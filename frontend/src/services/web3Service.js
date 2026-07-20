import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI, NETWORK_CONFIG } from '../contracts/config';

class Web3Service {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.account = null;
  }

  // Check if MetaMask is installed
  isMetaMaskInstalled() {
    return typeof window.ethereum !== 'undefined';
  }

  // Initialize provider
  async initProvider() {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed!');
    }

    this.provider = new ethers.BrowserProvider(window.ethereum);
    return this.provider;
  }

  // Connect wallet
  async connectWallet() {
    try {
      await this.initProvider();
      
      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      
      this.account = accounts[0];
      this.signer = await this.provider.getSigner();
      
      // Initialize contract
      if (CONTRACT_ADDRESS && CONTRACT_ABI.length > 0) {
        this.contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          CONTRACT_ABI,
          this.signer
        );
      }

      // Check network
      const network = await this.provider.getNetwork();
      console.log('Connected to network:', network.chainId);

      return {
        account: this.account,
        chainId: Number(network.chainId)
      };
    } catch (error) {
      console.error('Error connecting wallet:', error);
      throw error;
    }
  }

  // Disconnect wallet
  disconnectWallet() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.account = null;
  }

  // Switch network
  async switchNetwork(networkName = 'sepolia') {
    const networkConfig = NETWORK_CONFIG[networkName];
    
    if (!networkConfig) {
      throw new Error(`Network ${networkName} not configured`);
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: networkConfig.chainId }],
      });
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [networkConfig],
          });
        } catch (addError) {
          throw addError;
        }
      } else {
        throw switchError;
      }
    }
  }

  // Get contract instance
  getContract() {
    if (!this.contract) {
      throw new Error('Contract not initialized. Please connect wallet first.');
    }
    return this.contract;
  }

  // Create new batch
  async createBatch(batchId, productName) {
    const contract = this.getContract();
    const tx = await contract.createBatch(batchId, productName);
    await tx.wait();
    return tx;
  }

  // Set halal certificate
  async setHalalCertificate(batchId, certHash) {
    const contract = this.getContract();
    const tx = await contract.setHalalCertificate(batchId, certHash);
    await tx.wait();
    return tx;
  }

  // Confirm slaughter
  async confirmSlaughter(batchId) {
    const contract = this.getContract();
    const tx = await contract.confirmSlaughter(batchId);
    await tx.wait();
    return tx;
  }

  // Transfer to authority
  async transferToAuthority(batchId, authorityAddress) {
    const contract = this.getContract();
    const tx = await contract.transferToAuthority(batchId, authorityAddress);
    await tx.wait();
    return tx;
  }

  // Transfer to distributor
  async transferToDistributor(batchId, distributorAddress) {
    const contract = this.getContract();
    const tx = await contract.transferToDistributor(batchId, distributorAddress);
    await tx.wait();
    return tx;
  }

  // Update batch status
  async updateStatus(batchId, statusCode) {
    const contract = this.getContract();
    const tx = await contract.updateStatus(batchId, statusCode);
    await tx.wait();
    return tx;
  }

  // Transfer batch
  async transferBatch(batchId, toAddress) {
    const contract = this.getContract();
    const tx = await contract.transferBatch(batchId, toAddress);
    await tx.wait();
    return tx;
  }

  // Get batch information
  async getBatch(batchId) {
    const contract = this.getContract();
    const batch = await contract.getBatch(batchId);
    
    // Convert status number to string
    const statusCode = Number(batch[4]);
    const statusNames = ['Created', 'Slaughtered', 'Certified Halal', 'In Transit', 'At Retailer', 'Sold'];
    
    return {
      batchId: batchId,
      productName: batch[0],
      farmer: batch[1],
      producer: batch[1], // alias for farmer
      slaughterhouse: batch[2],
      currentOwner: batch[3],
      status: statusNames[statusCode] || 'Unknown',
      statusCode: statusCode,
      halalCertHash: batch[5],
      createdAt: Number(batch[6])
    };
  }

  // Check if address has role
  async hasRole(address, roleHash) {
    const contract = this.getContract();
    return await contract.roles(address, roleHash);
  }

  // Get all role hashes
  async getRoles() {
    const contract = this.getContract();
    return {
      FARMER: await contract.FARMER_ROLE(),
      SLAUGHTERHOUSE: await contract.SLAUGHTERHOUSE_ROLE(),
      AUTHORITY: await contract.AUTHORITY_ROLE(),
      DISTRIBUTOR: await contract.DISTRIBUTOR_ROLE(),
      RETAILER: await contract.RETAILER_ROLE()
    };
  }

  // Grant role (admin only)
  async grantRole(roleHash, address) {
    const contract = this.getContract();
    const tx = await contract.grantRole(roleHash, address);
    await tx.wait();
    return tx;
  }

  // Listen to events
  onBatchCreated(callback) {
    const contract = this.getContract();
    contract.on('BatchCreated', (batchId, productName, farmer, event) => {
      callback({ batchId, productName, farmer, event });
    });
  }

  onSlaughterConfirmed(callback) {
    const contract = this.getContract();
    contract.on('SlaughterConfirmed', (batchId, slaughterhouse, event) => {
      callback({ batchId, slaughterhouse, event });
    });
  }

  onTransferredToAuthority(callback) {
    const contract = this.getContract();
    contract.on('TransferredToAuthority', (batchId, slaughterhouse, authority, event) => {
      callback({ batchId, slaughterhouse, authority, event });
    });
  }

  onHalalCertified(callback) {
    const contract = this.getContract();
    contract.on('HalalCertified', (batchId, certHash, authority, event) => {
      callback({ batchId, certHash, authority, event });
    });
  }

  onTransferredToDistributor(callback) {
    const contract = this.getContract();
    contract.on('TransferredToDistributor', (batchId, authority, distributor, event) => {
      callback({ batchId, authority, distributor, event });
    });
  }

  onStatusUpdated(callback) {
    const contract = this.getContract();
    contract.on('StatusUpdated', (batchId, newStatus, event) => {
      callback({ batchId, newStatus, event });
    });
  }

  onBatchTransferred(callback) {
    const contract = this.getContract();
    contract.on('BatchTransferred', (batchId, from, to, event) => {
      callback({ batchId, from, to, event });
    });
  }

  // Remove all listeners
  removeAllListeners() {
    if (this.contract) {
      this.contract.removeAllListeners();
    }
  }

  // Format address for display
  formatAddress(address) {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  }

  // Format timestamp
  formatTimestamp(timestamp) {
    return new Date(timestamp * 1000).toLocaleString();
  }

  // Check if address is owner/admin
  async isOwner(address) {
    try {
      const contract = this.getContract();
      const admin = await contract.admin();
      return admin.toLowerCase() === address.toLowerCase();
    } catch (error) {
      console.error('Error checking owner:', error);
      return false;
    }
  }
}

export default new Web3Service();
