// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title HalalWagyuChain
 * @dev Halal Premium Frozen Wagyu Beef Supply Chain Tracking
 * @notice Group Metamang - CSCI 4312 Project
 */
contract HalalWagyuChain {
    
    // ============ State Variables ============
    
    address public admin;
    
    bytes32 public constant FARMER_ROLE = keccak256("FARMER");
    bytes32 public constant SLAUGHTERHOUSE_ROLE = keccak256("SLAUGHTERHOUSE");
    bytes32 public constant AUTHORITY_ROLE = keccak256("AUTHORITY");
    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR");
    bytes32 public constant RETAILER_ROLE = keccak256("RETAILER");
    
    mapping(address => mapping(bytes32 => bool)) public roles;
    
    enum SupplyChainStatus { 
        Created,
        Slaughtered,
        CertifiedHalal,
        InTransit,
        AtRetailer,
        Sold
    }
    
    struct Batch {
        string batchId;
        string productName;
        address farmer;
        address slaughterhouse;
        address currentOwner;
        SupplyChainStatus status;
        string halalCertHash;
        uint256 createdAt;
        bool exists;
    }
    
    mapping(string => Batch) public batches;
    
    // ============ Events ============
    
    event BatchCreated(string indexed batchId, string productName, address indexed farmer);
    event SlaughterConfirmed(string indexed batchId, address indexed slaughterhouse);
    event TransferredToAuthority(string indexed batchId, address indexed slaughterhouse, address indexed authority);
    event HalalCertified(string indexed batchId, string certHash, address indexed authority);
    event TransferredToDistributor(string indexed batchId, address indexed authority, address indexed distributor);
    event StatusUpdated(string indexed batchId, SupplyChainStatus newStatus);
    event BatchTransferred(string indexed batchId, address indexed from, address indexed to);
    event RoleGranted(bytes32 indexed role, address indexed account);
    
    // ============ Modifiers ============
    
    modifier onlyAdmin() {
        require(msg.sender == admin, "Caller is not admin");
        _;
    }
    
    modifier onlyRole(bytes32 _role) {
        require(roles[msg.sender][_role], "Caller does not have required role");
        _;
    }
    
    modifier onlyCurrentOwner(string memory _batchId) {
        require(batches[_batchId].currentOwner == msg.sender, "Caller is not the owner of this batch");
        _;
    }
    
    modifier batchExists(string memory _batchId) {
        require(batches[_batchId].exists, "Batch does not exist");
        _;
    }
    
    // ============ Constructor ============
    
    constructor() {
        admin = msg.sender;
        _grantRole(FARMER_ROLE, msg.sender);
        _grantRole(SLAUGHTERHOUSE_ROLE, msg.sender);
        _grantRole(AUTHORITY_ROLE, msg.sender);
        _grantRole(DISTRIBUTOR_ROLE, msg.sender);
        _grantRole(RETAILER_ROLE, msg.sender);
    }
    
    // ============ Functions ============
    
    function grantRole(bytes32 _role, address _account) external onlyAdmin {
        _grantRole(_role, _account);
    }
    
    function _grantRole(bytes32 _role, address _account) internal {
        roles[_account][_role] = true;
        emit RoleGranted(_role, _account);
    }
    
    function createBatch(string memory _batchId, string memory _productName) 
        external 
        onlyRole(FARMER_ROLE) 
    {
        require(!batches[_batchId].exists, "Batch ID already exists");
        require(bytes(_batchId).length > 0, "Batch ID cannot be empty");
        require(bytes(_productName).length > 0, "Product name cannot be empty");
        
        batches[_batchId] = Batch({
            batchId: _batchId,
            productName: _productName,
            farmer: msg.sender,
            slaughterhouse: address(0),
            currentOwner: msg.sender,
            status: SupplyChainStatus.Created,
            halalCertHash: "",
            createdAt: block.timestamp,
            exists: true
        });
        
        emit BatchCreated(_batchId, _productName, msg.sender);
    }
    
    function confirmSlaughter(string memory _batchId) 
        external 
        onlyRole(SLAUGHTERHOUSE_ROLE) 
        batchExists(_batchId) 
    {
        require(batches[_batchId].status == SupplyChainStatus.Created, "Batch must be in Created status");
        require(batches[_batchId].slaughterhouse == address(0), "Slaughter already confirmed");
        
        batches[_batchId].slaughterhouse = msg.sender;
        batches[_batchId].status = SupplyChainStatus.Slaughtered;
        
        emit SlaughterConfirmed(_batchId, msg.sender);
        emit StatusUpdated(_batchId, SupplyChainStatus.Slaughtered);
    }
    
    function transferToAuthority(string memory _batchId, address _authority) 
        external 
        onlyRole(SLAUGHTERHOUSE_ROLE) 
        batchExists(_batchId) 
    {
        require(msg.sender == batches[_batchId].slaughterhouse, "Only slaughterhouse can transfer");
        require(batches[_batchId].status == SupplyChainStatus.Slaughtered, "Batch must be slaughtered first");
        require(_authority != address(0), "Invalid authority address");
        require(roles[_authority][AUTHORITY_ROLE], "Recipient must have authority role");
        
        batches[_batchId].currentOwner = _authority;
        
        emit TransferredToAuthority(_batchId, msg.sender, _authority);
    }
    
    function setHalalCertificate(string memory _batchId, string memory _certHash) 
        external 
        onlyRole(AUTHORITY_ROLE) 
        batchExists(_batchId) 
    {
        require(bytes(_certHash).length > 0, "Certificate hash cannot be empty");
        require(bytes(batches[_batchId].halalCertHash).length == 0, "Certificate already issued");
        require(batches[_batchId].status == SupplyChainStatus.Slaughtered, "Batch must be slaughtered first");
        require(batches[_batchId].currentOwner == msg.sender, "Only current owner can certify");
        
        batches[_batchId].halalCertHash = _certHash;
        batches[_batchId].status = SupplyChainStatus.CertifiedHalal;
        
        emit HalalCertified(_batchId, _certHash, msg.sender);
        emit StatusUpdated(_batchId, SupplyChainStatus.CertifiedHalal);
    }
    
    function transferToDistributor(string memory _batchId, address _distributor) 
        external 
        onlyRole(AUTHORITY_ROLE) 
        batchExists(_batchId) 
    {
        require(msg.sender == batches[_batchId].currentOwner, "Only current owner can transfer");
        require(batches[_batchId].status == SupplyChainStatus.CertifiedHalal, "Batch must be certified first");
        require(_distributor != address(0), "Invalid distributor address");
        require(roles[_distributor][DISTRIBUTOR_ROLE], "Recipient must have distributor role");
        
        batches[_batchId].currentOwner = _distributor;
        
        emit TransferredToDistributor(_batchId, msg.sender, _distributor);
        emit BatchTransferred(_batchId, msg.sender, _distributor);
    }
    
    function updateStatus(string memory _batchId, SupplyChainStatus _newStatus) 
        external 
        onlyCurrentOwner(_batchId) 
        batchExists(_batchId) 
    {
        batches[_batchId].status = _newStatus;
        emit StatusUpdated(_batchId, _newStatus);
    }
    
    function transferBatch(string memory _batchId, address _to) 
        external 
        onlyCurrentOwner(_batchId) 
        batchExists(_batchId) 
    {
        require(_to != address(0), "Invalid target address");
        require(_to != msg.sender, "Cannot transfer to self");
        
        address previousOwner = batches[_batchId].currentOwner;
        batches[_batchId].currentOwner = _to;
        
        emit BatchTransferred(_batchId, previousOwner, _to);
    }
    
    function getBatch(string memory _batchId) 
        external 
        view 
        batchExists(_batchId) 
        returns (
            string memory productName,
            address farmer,
            address slaughterhouse,
            address currentOwner,
            string memory status,
            string memory halalCertHash,
            uint256 createdAt
        ) 
    {
        Batch memory b = batches[_batchId];
        
        string memory statusStr;
        if (b.status == SupplyChainStatus.Created) statusStr = "Created";
        else if (b.status == SupplyChainStatus.Slaughtered) statusStr = "Slaughtered";
        else if (b.status == SupplyChainStatus.CertifiedHalal) statusStr = "Certified Halal";
        else if (b.status == SupplyChainStatus.InTransit) statusStr = "In Transit";
        else if (b.status == SupplyChainStatus.AtRetailer) statusStr = "At Retailer";
        else statusStr = "Sold";
        
        return (b.productName, b.farmer, b.slaughterhouse, b.currentOwner, statusStr, b.halalCertHash, b.createdAt);
    }
}