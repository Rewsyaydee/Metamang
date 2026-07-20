# Deployment Instructions

## Quick Start Guide

### Step 1: Install Dependencies
```bash
npm install
cd frontend && npm install && cd ..
```

### Step 2: Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env and add:
# - Your MetaMask private key (for deployment)
# - Sepolia RPC URL (use Alchemy or Infura)
# - Etherscan API key (for contract verification)
```

### Step 3: Get Sepolia ETH
1. Visit https://sepoliafaucet.com/
2. Enter your wallet address
3. Receive testnet ETH (required for deployment)

### Step 4: Deploy Smart Contract
```bash
# Compile the contract
npx hardhat compile

# Deploy to Sepolia testnet
npm run deploy

# Note the deployed contract address
# Example output: "HalalWagyuChain deployed to: 0x1234..."
```

### Step 5: Configure Frontend
```bash
cd frontend

# Create .env file
cp .env.example .env

# Edit frontend/.env and set:
REACT_APP_CONTRACT_ADDRESS=0x_YOUR_DEPLOYED_CONTRACT_ADDRESS
REACT_APP_NETWORK_ID=11155111
REACT_APP_NETWORK_NAME=Sepolia
```

### Step 6: Start Frontend
```bash
# From frontend directory
npm start

# Application will open at http://localhost:3000
```

### Step 7: Grant Roles
```bash
# Grant roles to other addresses (optional)
# Edit scripts/grantRoles.js with target addresses
CONTRACT_ADDRESS=0x... TARGET_ADDRESS=0x... node scripts/grantRoles.js
```

---

## Testing Instructions

### Run All Tests
```bash
npm test
```

### Expected Test Output
```
  HalalWagyuChain - Supply Chain Management Tests
    Test 1: End-to-End Supply Chain Flow
      ✓ Should successfully track a batch through the complete supply chain lifecycle (2500ms)
    Test 2: Role-Based Access Control
      ✓ Should enforce role-based permissions correctly across all operations (1800ms)
    Test 3: Data Integrity and Certificate Immutability
      ✓ Should maintain data integrity and prevent certificate tampering (1500ms)

  3 passing (6s)
```

---

## Using the dApp

### For Producers
1. Connect MetaMask
2. Select "Producer" role
3. Create batch: BATCH-WAGYU-2026-001
4. Transfer to distributor address

### For Halal Authority
1. Select "Halal Authority" role
2. Enter batch ID to certify
3. Generate sample hash or enter IPFS hash
4. Issue certificate

### For Distributors
1. Select "Distributor" role
2. Update batch status to "In Transit"
3. Transfer to retailer address

### For Retailers
1. Select "Retailer" role
2. Verify received batches
3. Mark as sold when purchased

### For Consumers
1. Select "Consumer" role
2. Enter batch ID from packaging
3. View complete supply chain journey
4. Verify halal certification

---

## Troubleshooting

### MetaMask Not Connecting
- Ensure MetaMask is installed
- Check network is set to Sepolia
- Refresh page and try again

### Transaction Failing
- Ensure sufficient Sepolia ETH
- Check correct role is granted
- Verify contract address is correct

### Frontend Not Loading Contract
- Verify REACT_APP_CONTRACT_ADDRESS in frontend/.env
- Ensure contract is deployed
- Check browser console for errors

### Wrong Network Error
- Click "Switch Network" button
- Or manually switch MetaMask to Sepolia

---

## Network Configuration

### Add Sepolia to MetaMask
- Network Name: Sepolia Test Network
- RPC URL: https://rpc.sepolia.org
- Chain ID: 11155111
- Currency Symbol: ETH
- Block Explorer: https://sepolia.etherscan.io

---

## Production Deployment Checklist

- [ ] Audit smart contract code
- [ ] Run comprehensive tests
- [ ] Deploy to mainnet (when ready)
- [ ] Verify contract on Etherscan
- [ ] Configure production frontend
- [ ] Set up IPFS node or use Pinata
- [ ] Configure production RPC provider
- [ ] Set up monitoring and alerts
- [ ] Document API endpoints
- [ ] Create user guide
- [ ] Train stakeholders
- [ ] Establish support process
