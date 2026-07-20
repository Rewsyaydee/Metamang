# 🚀 Quick Start Guide - Halal Wagyu Supply Chain dApp

## Overview
This guide will help you deploy and test the complete full-stack Halal Wagyu Supply Chain dApp from start to finish. The dApp features a single unified HTML interface (metamang.html) with role-based dashboards, Web3 integration, and MetaMask wallet management.

---

## ✅ Prerequisites

Before starting, ensure you have:
- [x] Node.js v16+ installed
- [x] MetaMask browser extension installed
- [x] Code editor (VS Code recommended)
- [x] Basic knowledge of Solidity and Ethereum
- [x] For Sepolia: Sepolia testnet ETH from https://sepoliafaucet.com/

---

## 📦 Step 1: Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies (optional - static HTML only)
cd frontend
npm install
cd ..
```

**Expected output:** All packages should install without errors.

---

## ⚙️ Step 2: Configure Environment (Optional - For Sepolia)

### Backend Configuration

```bash
# Copy environment template
cp .env.example .env
```

Edit `.env` file for Sepolia deployment:
```env
PRIVATE_KEY=your_metamask_private_key_here
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
```

⚠️ **Security:** Never commit your `.env` file or share your private key!

---

## 🧪 Step 3: Run Tests

Before deploying, verify everything works:

```bash
npm test
```

**Expected output:**
```
  HalalWagyuChain - Supply Chain Management Tests
    ✓ Role-based access control
    ✓ Batch creation and management
    ✓ End-to-end supply chain flow

  3 passing (6s)
```

✅ If all tests pass, proceed to deployment!

---

## 🚀 Step 4: Start Local Node & Deploy Smart Contract

### Terminal 1: Start Hardhat Local Node

```bash
npx hardhat node
```

**Expected output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/
Accounts generated and funded (20 accounts)
```

### Terminal 2: Deploy Contract to Local Network

```bash
npm run deploy:local
```

**Expected output:**
```
✅ HalalWagyuChain deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**Save this address!** The contract address is hardcoded in `metamang.html` - verify it matches.

---

## 🌐 Step 5: Start Frontend Server

### Terminal 3: Serve Frontend

```bash
cd frontend
npm start
```

**Expected output:**
```
Starting up http-server, serving ./
Hit CTRL-C to stop the server.

http://127.0.0.1:8080 or http://localhost:8080
```

**Note:** The server may run on port 8080 or 3000 depending on availability. Check the terminal output.

Open your browser to: **http://localhost:8080/metamang.html** (or the port shown in terminal)

---

## 🔗 Step 6: Connect MetaMask

### Add Local Network to MetaMask

1. Open MetaMask
2. Click Network dropdown → Add a custom network
3. Fill in:
   - **Network Name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency Symbol:** ETH
4. Click **Save**

### Import Test Accounts

From the `hardhat node` terminal output, copy any private key (usually Account 0-19).

In MetaMask:
1. Click account icon → Import Account
2. Paste private key
3. Click **Import**

### Connect to dApp

1. Refresh http://localhost:8080/metamang.html
2. Click **"Connect MetaMask"** button
3. Approve the connection in MetaMask popup
4. You're connected! Your account address should appear.

---

## 👥 Step 7: Grant Roles to Test Accounts

The dApp uses **6 role-based dashboards:**

| Role | Dashboard | Capabilities |
|------|-----------|---------------|
| **FARMER** | Farmer Portal | Create batches, transfer ownership |
| **SLAUGHTERHOUSE** | Slaughterhouse | Confirm slaughter, transfer to authority |
| **AUTHORITY** | Halal Authority | Issue Halal certificates, transfer to distributor |
| **DISTRIBUTOR** | Distributor Portal | Update batch status, transfer to retailer |
| **RETAILER** | Retailer Portal | Receive batches, transfer to consumers |
| **CONSUMER** | Consumer View | Track batches (read-only) |

### Method 1: Via dApp Admin Dashboard (Easiest)

1. **Make sure deployer account is connected** (the one that deployed the contract)
2. The **Admin Dashboard** will auto-load (shows "Access Control" heading)
3. Fill in:
   - **Wallet Address:** The MetaMask account to grant role to
   - **Assign Protocol Role:** Select from dropdown
4. Click **"GRANT PERMISSIONED ACCESS"**
5. Confirm transaction in MetaMask
6. ✅ Role granted!

### Method 2: Via Hardhat Console

```bash
npx hardhat console --network localhost
```

Then paste:
```javascript
const contract = await ethers.getContractAt("HalalWagyuChain", "0x5FbDB2315678afecb367f032d93F642f64180aa3");
const FARMER_ROLE = ethers.keccak256(ethers.toUtf8Bytes('FARMER'));
const targetAddress = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";

await contract.grantRole(FARMER_ROLE, targetAddress);
console.log("Role granted!");
```

---

## 🎯 Step 8: Test Supply Chain Workflow

### Complete End-to-End Flow

**Setup:** Use 5+ test MetaMask accounts with these roles:
- Account 1: FARMER
- Account 2: SLAUGHTERHOUSE  
- Account 3: AUTHORITY
- Account 4: DISTRIBUTOR
- Account 5: RETAILER

### Workflow Steps

**1. Farmer creates batch:**
   - Switch to farmer account
   - Refresh (auto-loads Farmer Portal)
   - Enter Batch ID: `BATCH-WAGYU-2026-001`
   - Enter Product: `Premium Halal Wagyu A5`
   - Click **CREATE BATCH ON-CHAIN**

**2. Farmer transfers to slaughterhouse:**
   - Stay in farmer account
   - Transfer Batch ID: `BATCH-WAGYU-2026-001`
   - To slaughterhouse address
   - Click **TRANSFER BATCH**

**3. Slaughterhouse updates status:**
   - Switch to slaughterhouse account
   - Slaughterhouse portal auto-loads
   - Batch ID: `BATCH-WAGYU-2026-001`
   - Status: `In Transit`
   - Click **UPDATE STATUS**

**4. Authority issues certificate:**
   - Switch to authority account
   - Click **HALAL AUTH** in sidebar
   - Batch ID: `BATCH-WAGYU-2026-001`
   - Certificate Hash: `QmExample1234567890abcdef`
   - Click **ISSUE HALAL CERTIFICATE**

**5. Distributor transfers to retailer:**
   - Switch to distributor account
   - Click **DISTRIBUTOR** in sidebar
   - Batch ID: `BATCH-WAGYU-2026-001`
   - Retailer Address: retailer's address
   - Click **TRANSFER TO RETAILER**

**6. Consumer tracks batch:**
   - Switch to any account
   - Click **CONSUMER VIEW** in sidebar
   - Batch ID: `BATCH-WAGYU-2026-001`
   - Click **TRACK BATCH**
   - ✅ See full supply chain history!

---

## 🎨 Frontend Features

### Main Interface: metamang.html

Single unified HTML file with:
- 🎭 **6 Role-Based Dashboards** - Auto-load per connected account
- 🔐 **Full MetaMask Integration** - ethers.js v6 Web3
- 📊 **Transaction History** - Real-time event logging
- 🌐 **Network Detection** - Auto-detects Hardhat (ChainID 31337)
- 📝 **Form Validation** - Client-side error checking
- 💎 **Modern Design** - Tailwind CSS, crystal cards, MetaMask orange

### Sidebar Navigation

Shows dynamically based on your roles:
- **Admin View** (if contract deployer)
- **Farmer Portal**
- **Halal Authority**
- **Slaughterhouse**
- **Distributor Portal**
- **Retailer Portal**
- **Consumer View** (always available)

---

## 🔑 Role Dashboards

| Role | Features |
|------|----------|
| **Admin** | Grant roles to any address |
| **Farmer** | Create batches, transfer ownership |
| **Slaughterhouse** | Confirm slaughter, update status |
| **Authority** | Issue Halal certificates |
| **Distributor** | Update status, transfer to retailer |
| **Retailer** | Receive batches, send to consumer |
| **Consumer** | Track any batch (read-only) |

---

## 📋 Batch Status Lifecycle

```
0 = Created        → Farmer creates
1 = Slaughtered    → Slaughterhouse confirms
2 = Certified Halal → Authority certifies
3 = In Transit     → Distributor in transit
4 = At Retailer    → Distributor delivers
5 = Sold           → Retailer marks sold
```

---

## 🧪 Testing Contract Functions

### Hardhat Console Tests

```bash
npx hardhat console --network localhost
```

**Test role granting:**
```javascript
const contract = await ethers.getContractAt("HalalWagyuChain", "0x5FbDB2315678afecb367f032d93F642f64180aa3");
const FARMER = ethers.keccak256(ethers.toUtf8Bytes('FARMER'));
const targetAddress = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";

// Grant role
await contract.grantRole(FARMER, targetAddress);

// Verify
const hasRole = await contract.roles(targetAddress, FARMER);
console.log("Has FARMER role:", hasRole);
```

**Test batch creation:**
```javascript
const contract = await ethers.getContractAt("HalalWagyuChain", "0x5FbDB2315678afecb367f032d93F642f64180aa3");
await contract.createBatch("BATCH-001", "Premium Wagyu");
const batch = await contract.getBatch("BATCH-001");
console.log("Batch created:", batch);
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| **MetaMask not detected** | Install MetaMask, refresh page, check whitelist |
| **Wrong network warning** | Click dropdown → Select "Hardhat Local" |
| **Contract not initialized** | Check CONTRACT_ADDRESS in metamang.html matches deployment |
| **"Caller not owner" error** | Ensure batch was transferred to your account first |
| **"Caller missing role" error** | Grant role via Admin Dashboard, reconnect MetaMask |
| **Local node disconnecting** | Restart `npx hardhat node`, hard refresh page |
| **"RPC too many errors"** | Restart local node, clear MetaMask cache |

---

## 📁 Project Structure

```
Metamang VOL 2/
├── contracts/
│   └── HalalWagyuChain.sol         # Smart contract
├── scripts/
│   ├── deploy.js                   # Deploy to Sepolia
│   ├── deploy-simple.js            # Deploy script
│   └── grantRoles.js               # Grant roles
├── test/
│   └── HalalWagyuChain.test.js    # Unit tests
├── frontend/
│   ├── metamang.html               # MAIN dApp
│   ├── package.json
│   └── public/
│       └── contracts/
│           └── HalalWagyuChain.json  # ABI
├── deployments/
│   └── localhost.json              # Deployment info
├── hardhat.config.js               # Configuration
├── package.json                    # Dependencies
├── QUICKSTART.md                   # This file
└── README.md                       # Full docs
```

---

## 📊 Useful Commands

```bash
# Start local blockchain
npx hardhat node

# Deploy contract
npm run deploy:local

# Run tests
npm test

# Hardhat console
npx hardhat console --network localhost

# Deploy to Sepolia
npm run deploy

# Verify on Etherscan
npx hardhat verify --network sepolia 0xADDRESS
```

---

## ✅ Success Checklist

- [ ] Node.js installed
- [ ] Hardhat node running
- [ ] Contract deployed
- [ ] Frontend serving
- [ ] MetaMask connected
- [ ] Test accounts imported
- [ ] Roles granted
- [ ] Can create batch
- [ ] Can track batch
- [ ] Transaction history showing

---

**🎊 Your dApp is ready!**

Built with ❤️ by **Metamang Group**  
CSCI 4312 - January 2026
