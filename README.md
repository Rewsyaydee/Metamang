# Halal Wagyu Supply Chain - Complete dApp

## 📋 Project Overview

A comprehensive blockchain-based supply chain tracking system for Halal Premium Frozen Wagyu Beef. This decentralized application (dApp) provides end-to-end traceability from production to retail, ensuring authenticity and halal certification verification.

**Group:** Metamang  
**Course:** CSCI 4312  
**Blockchain:** Ethereum (Sepolia Testnet)  
**Smart Contract:** Solidity 0.8.20  
**Framework:** Hardhat  
**Frontend:** React + ethers.js  

---

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Producer │  │ Authority│  │Distributor│  │ Retailer │   │
│  │Dashboard │  │Dashboard │  │Dashboard │  │Dashboard │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │             │          │
│       └─────────────┴──────────────┴─────────────┘          │
│                          │                                   │
│              ┌───────────▼──────────┐                        │
│              │   Web3 Service       │                        │
│              │   (ethers.js v6)     │                        │
│              └───────────┬──────────┘                        │
└────────────────────────────┼─────────────────────────────────┘
                             │
                             │ RPC Calls
                             │
┌────────────────────────────▼─────────────────────────────────┐
│                     Blockchain Layer                          │
│                    (Ethereum Sepolia)                         │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │         HalalWagyuChain Smart Contract                  │ │
│  │                                                          │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │ │
│  │  │  Role-Based  │  │    Batch     │  │   Transfer   │ │ │
│  │  │    Access    │  │  Management  │  │   & Status   │ │ │
│  │  │   Control    │  │              │  │   Updates    │ │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │ │
│  │                                                          │ │
│  │  Events: BatchCreated, HalalCertified,                  │ │
│  │          BatchTransferred, StatusUpdated                │ │
│  └─────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────┘
                             │
                             │
┌────────────────────────────▼─────────────────────────────────┐
│                     External Services                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   MetaMask   │  │     IPFS     │  │  Etherscan   │       │
│  │   Wallet     │  │  (Halal Cert)│  │  (Verifier)  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└───────────────────────────────────────────────────────────────┘
```

### Component Architecture

#### Backend (Smart Contract)
- **File:** `contracts/HalalWagyuChain.sol`
- **Language:** Solidity ^0.8.0
- **Key Features:**
  - Role-based access control (RBAC)
  - Batch lifecycle management
  - Halal certification storage (IPFS hash)
  - Ownership transfer mechanism
  - Event emission for tracking

#### Frontend (React Application)
- **Framework:** React 18
- **Web3 Library:** ethers.js v6
- **Components:**
  - `App.js` - Main application and wallet connection
  - `ProducerDashboard.js` - Create batches, transfer ownership
  - `AuthorityDashboard.js` - Issue halal certificates
  - `DistributorDashboard.js` - Update status, transfer to retailer
  - `RetailerDashboard.js` - Mark products as sold
  - `ConsumerView.js` - Track product journey

#### Services Layer
- **web3Service.js** - Abstracts blockchain interactions
  - Wallet connection
  - Contract instantiation
  - Transaction handling
  - Event listeners
  - Error handling

---

## 🎭 Actors & Use Cases

### 1. Producer 🏭
**Responsibilities:**
- Create new beef batches
- Transfer batches to distributors
- Track batch status

**Use Cases:**
- Create batch with unique ID and product details
- Transfer ownership to distributor
- View batch information and QR code

### 2. Halal Authority ✅
**Responsibilities:**
- Issue halal certificates
- Verify batch compliance
- Maintain certification records

**Use Cases:**
- Issue halal certificate (IPFS hash)
- Verify batch certification status
- View batch details for audit

### 3. Distributor 🚚
**Responsibilities:**
- Manage logistics
- Update shipment status
- Transfer to retailers

**Use Cases:**
- Update batch status (In Transit)
- Transfer batches to retailers
- Track shipment location

### 4. Retailer 🏪
**Responsibilities:**
- Receive products
- Manage inventory
- Process sales

**Use Cases:**
- Verify received batches
- Mark products as sold
- View product details for customers

### 5. Consumer 👤
**Responsibilities:**
- Track product journey
- Verify halal certification
- Access product information

**Use Cases:**
- Search batch by ID or QR code
- View complete supply chain timeline
- Verify halal certification
- Access certificate documents

---

## 🔐 Security Features

### 1. Role-Based Access Control (RBAC)
```solidity
bytes32 public constant PRODUCER_ROLE = keccak256("PRODUCER");
bytes32 public constant AUTHORITY_ROLE = keccak256("AUTHORITY");
bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR");
bytes32 public constant RETAILER_ROLE = keccak256("RETAILER");
```

### 2. Ownership Verification
- Only current owner can transfer batch
- Only admin can grant roles
- Batch existence validation

### 3. Data Immutability
- Halal certificates cannot be modified once issued
- Batch IDs must be unique
- Blockchain ensures tamper-proof records

### 4. Input Validation
- Non-empty batch IDs
- Non-empty product names
- Valid Ethereum addresses
- Certificate hash validation

---

## 📦 Smart Contract Details

### State Variables
```solidity
address public admin;
mapping(address => mapping(bytes32 => bool)) public roles;
mapping(string => Batch) public batches;
```

### Batch Structure
```solidity
struct Batch {
    string batchId;
    string productName;
    address producer;
    address currentOwner;
    SupplyChainStatus status;
    string halalCertHash;
    uint256 createdAt;
    bool exists;
}
```

### Supply Chain Statuses
0. **Produced** - Initial creation by producer
1. **Certified** - Halal certificate issued
2. **InTransit** - Being transported
3. **AtRetailer** - Received by retailer
4. **Sold** - Purchased by consumer

### Key Functions

#### Public Functions
1. `createBatch(string batchId, string productName)` - Producer only
2. `setHalalCertificate(string batchId, string certHash)` - Authority only
3. `updateStatus(string batchId, SupplyChainStatus status)` - Current owner
4. `transferBatch(string batchId, address to)` - Current owner
5. `getBatch(string batchId)` - Public view
6. `grantRole(bytes32 role, address account)` - Admin only

#### Events
```solidity
event BatchCreated(string indexed batchId, string productName, address indexed producer);
event HalalCertified(string indexed batchId, string certHash, address indexed authority);
event StatusUpdated(string indexed batchId, SupplyChainStatus newStatus);
event BatchTransferred(string indexed batchId, address indexed from, address indexed to);
event RoleGranted(bytes32 indexed role, address indexed account);
```

---

## 🧪 Testing Strategy

### Test Suite (Mocha + Chai)

#### Test 1: End-to-End Supply Chain Flow ✅
**Purpose:** Validate complete product journey

**Steps:**
1. Producer creates batch
2. Authority certifies batch
3. Producer transfers to distributor
4. Distributor updates status to InTransit
5. Distributor transfers to retailer
6. Retailer updates status to AtRetailer

**Validation:**
- All state transitions successful
- Events emitted correctly
- Data persistence verified

#### Test 2: Role-Based Access Control ✅
**Purpose:** Ensure security permissions work correctly

**Steps:**
1. Verify non-producer cannot create batch
2. Verify producer can create batch
3. Verify non-authority cannot certify
4. Verify authority can certify
5. Verify non-owner cannot transfer

**Validation:**
- Unauthorized access denied
- Authorized operations succeed
- Role assignments correct

#### Test 3: Data Integrity & Immutability ✅
**Purpose:** Validate data protection mechanisms

**Steps:**
1. Test duplicate batch prevention
2. Test certificate immutability
3. Verify data persistence
4. Test invalid input rejection

**Validation:**
- Duplicate batches rejected
- Certificates cannot be modified
- All data persists correctly
- Invalid inputs rejected

### Running Tests
```bash
npm test
```

**Expected Output:**
```
  HalalWagyuChain - Supply Chain Management Tests
    Test 1: End-to-End Supply Chain Flow
      ✓ Should successfully track a batch through the complete supply chain lifecycle
    Test 2: Role-Based Access Control
      ✓ Should enforce role-based permissions correctly across all operations
    Test 3: Data Integrity and Certificate Immutability
      ✓ Should maintain data integrity and prevent certificate tampering

  3 passing (2s)
```

---

## 🚀 Deployment Guide

### Prerequisites
```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# - PRIVATE_KEY (from MetaMask)
# - SEPOLIA_RPC_URL
# - ETHERSCAN_API_KEY (for verification)
```

### Local Development
```bash
# Start local Hardhat node
npm run node

# Deploy to local network (new terminal)
npm run deploy:local

# Run tests
npm test
```

### Sepolia Testnet Deployment
```bash
# Compile contracts
npm run compile

# Deploy to Sepolia
npm run deploy

# Verify on Etherscan
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

### Frontend Setup
```bash
# Install frontend dependencies
npm run frontend:install

# Update frontend/.env with deployed contract address
# REACT_APP_CONTRACT_ADDRESS=0x...

# Start frontend
npm run frontend

# Build for production
npm run frontend:build
```

---

## 🌐 Frontend Features

### 1. MetaMask Integration
- Automatic wallet detection
- Connect/disconnect functionality
- Network switching (to Sepolia)
- Account change detection

### 2. Role-Based Dashboards
Each role has a custom interface with relevant functions:

**Producer:**
- Create new batches
- Transfer to distributors
- Track batch status
- Generate QR codes

**Halal Authority:**
- Issue certificates (IPFS integration)
- Verify batches
- View certification status

**Distributor:**
- Update shipment status
- Transfer to retailers
- Track logistics

**Retailer:**
- Receive inventory
- Mark as sold
- View product history

**Consumer:**
- Track products by batch ID or QR
- View complete journey timeline
- Verify halal certification
- Access certificate documents

### 3. Real-Time Updates
- Transaction confirmation toasts
- Status change notifications
- Error handling with user-friendly messages

### 4. QR Code Integration
- Generate QR codes for batches
- Scan to view product details
- Share product information

---

## 🔗 IPFS Integration

### Certificate Storage
Halal certificates are stored on IPFS (InterPlanetary File System) for:
- Decentralized storage
- Content addressability
- Immutability
- Global accessibility

### Implementation
```javascript
// Upload certificate to IPFS
const ipfsHash = await uploadToIPFS(certificateFile);

// Store hash on blockchain
await contract.setHalalCertificate(batchId, ipfsHash);

// Retrieve certificate
const url = `https://ipfs.io/ipfs/${ipfsHash}`;
```

### Benefits
- Reduces blockchain storage costs
- Maintains document integrity
- Enables document verification
- Supports large files

---

## 📊 Features Summary

### Implemented Features ✅

1. **Role-Based Access Control**
   - Admin, Producer, Authority, Distributor, Retailer roles
   - Permission validation at smart contract level
   - Frontend role detection and UI adaptation

2. **Complete Supply Chain Tracking**
   - Batch creation and management
   - Status transitions (5 stages)
   - Ownership transfers
   - Timeline visualization

3. **Halal Certification**
   - IPFS hash storage
   - Immutable certificates
   - Verification interface
   - Certificate document access

4. **QR Code Integration**
   - Batch QR generation
   - Product information encoding
   - Consumer scanning support

5. **Web3 Integration**
   - MetaMask wallet connection
   - Sepolia testnet support
   - Transaction management
   - Event listening

6. **User Interface**
   - Responsive design
   - Role-specific dashboards
   - Real-time notifications (toasts)
   - Mobile-friendly

7. **Testing**
   - 3 comprehensive test suites
   - End-to-end flow testing
   - Security testing
   - Data integrity testing

8. **Developer Tools**
   - Hardhat configuration
   - Deployment scripts
   - Role management scripts
   - Network configuration

---

## 📱 User Workflows

### Workflow 1: Producer Creates Batch
1. Connect MetaMask wallet
2. Select "Producer" role
3. Navigate to "Create New Batch"
4. Enter Batch ID (e.g., BATCH-WAGYU-2026-001)
5. Enter Product Name
6. Click "Create Batch"
7. Confirm transaction in MetaMask
8. View success notification
9. Generate QR code for batch

### Workflow 2: Authority Certifies Batch
1. Connect MetaMask
2. Select "Halal Authority" role
3. Enter Batch ID to certify
4. Upload certificate to IPFS (or use sample hash)
5. Enter IPFS hash
6. Click "Issue Certificate"
7. Confirm transaction
8. Certificate is now immutable on blockchain

### Workflow 3: Complete Supply Chain Journey
1. **Producer** creates batch → Status: Produced
2. **Authority** certifies → Status: Certified Halal
3. **Producer** transfers to distributor
4. **Distributor** updates → Status: In Transit
5. **Distributor** transfers to retailer
6. **Retailer** receives → Status: At Retailer
7. **Retailer** sells → Status: Sold
8. **Consumer** tracks entire journey

---

## 🔧 Technology Stack

### Backend
- **Solidity** ^0.8.0 - Smart contract language
- **Hardhat** 2.19.0 - Development environment
- **OpenZeppelin** 5.0.0 - Security libraries
- **ethers.js** 6.9.0 - Ethereum library

### Frontend
- **React** 18.2.0 - UI framework
- **ethers.js** 6.9.0 - Web3 integration
- **qrcode.react** 3.1.0 - QR code generation
- **react-toastify** 9.1.3 - Notifications
- **react-router-dom** 6.20.0 - Routing

### Testing
- **Mocha** - Test framework
- **Chai** - Assertion library
- **Hardhat Network Helpers** - Testing utilities

### Infrastructure
- **Ethereum Sepolia** - Testnet
- **IPFS** - Decentralized storage
- **MetaMask** - Wallet provider
- **Etherscan** - Block explorer

---

## 📈 Gas Optimization

### Strategies Implemented
1. **Efficient Data Structures**
   - Using mappings over arrays
   - Minimal storage variables
   - Packed struct members

2. **Function Modifiers**
   - Reduced redundant code
   - Gas-efficient validation

3. **Event Usage**
   - Indexed parameters for efficient filtering
   - Off-chain data aggregation

### Estimated Gas Costs (Sepolia)
- Deploy Contract: ~2,500,000 gas
- Create Batch: ~150,000 gas
- Set Certificate: ~80,000 gas
- Transfer Batch: ~60,000 gas
- Update Status: ~50,000 gas

---

## 🛠️ Maintenance & Upgrades

### Future Enhancements
1. **Upgradeable Contracts** - Proxy pattern
2. **Multi-Language Support** - i18n
3. **Mobile App** - React Native
4. **IoT Integration** - Temperature sensors
5. **Analytics Dashboard** - Supply chain metrics
6. **Batch Search** - Advanced filtering
7. **Notifications** - Email/SMS alerts
8. **Document Upload** - Direct IPFS integration

---

## 📞 Support & Resources

### Documentation
- **Hardhat Docs:** https://hardhat.org/docs
- **ethers.js Docs:** https://docs.ethers.org/v6/
- **Solidity Docs:** https://docs.soliditylang.org/
- **React Docs:** https://react.dev/

### Testnet Resources
- **Sepolia Faucet:** https://sepoliafaucet.com/
- **Etherscan Sepolia:** https://sepolia.etherscan.io/
- **Chainlist:** https://chainlist.org/

### Project Structure
```
halal-wagyu-supply-chain/
├── contracts/
│   └── HalalWagyuChain.sol
├── scripts/
│   ├── deploy.js
│   └── grantRoles.js
├── test/
│   └── HalalWagyuChain.test.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── contracts/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── hardhat.config.js
├── package.json
└── README.md
```

---

## ✅ Project Completion Checklist

- [x] Smart contract development (Solidity)
- [x] Hardhat project setup
- [x] Role-based access control
- [x] Complete supply chain flow
- [x] Halal certification management
- [x] Unit testing (3 comprehensive tests)
- [x] Deployment scripts
- [x] React frontend development
- [x] Role-specific dashboards (5 roles)
- [x] MetaMask integration
- [x] Web3 service layer (ethers.js)
- [x] QR code generation
- [x] IPFS integration (certificate storage)
- [x] Sepolia testnet configuration
- [x] Responsive UI design
- [x] Real-time notifications
- [x] Event listening
- [x] Error handling
- [x] Documentation

---

## 📄 License

MIT License - Metamang Group © 2026

---

**Built with ❤️ by Metamang Group**
