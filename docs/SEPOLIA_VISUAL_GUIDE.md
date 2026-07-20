# 🗺️ Sepolia Deployment Visual Guide

Complete visual walkthrough of deploying to Sepolia testnet.

---

## 📊 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   YOUR COMPUTER (Local)                      │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  VS Code / Node.js Environment                       │   │
│  │                                                      │   │
│  │  1. Smart Contract Code (Solidity)                  │   │
│  │  2. Deployment Script (JavaScript)                  │   │
│  │  3. Frontend Code (React)                           │   │
│  │  4. .env Configuration File                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │                                     │
│                          │ npx hardhat run deploy.js           │
│                          ▼                                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MetaMask Wallet                                     │   │
│  │  ├─ Address: 0x123abc...                             │   │
│  │  ├─ Balance: 0.5 Sepolia ETH                         │   │
│  │  └─ Private Key: 0xabc123...                         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                         │
                         │ HTTPS/RPC Connection
                         │
┌─────────────────────────────────────────────────────────────┐
│              SEPOLIA TESTNET (Blockchain)                    │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Sepolia Chain                                       │   │
│  │  Chain ID: 11155111                                  │   │
│  │                                                      │   │
│  │  ┌────────────────────────────────────────────┐     │   │
│  │  │  HalalWagyuChain Smart Contract            │     │   │
│  │  │  Address: 0x1234567890...                  │     │   │
│  │  │  ├─ createBatch()                          │     │   │
│  │  │  ├─ confirmSlaughter()                     │     │   │
│  │  │  ├─ transferBatch()                        │     │   │
│  │  │  └─ ... (other functions)                  │     │   │
│  │  └────────────────────────────────────────────┘     │   │
│  │                                                      │   │
│  │  Transactions:                                       │   │
│  │  ├─ Batch #1 ✓ Confirmed                            │   │
│  │  ├─ Batch #2 ✓ Confirmed                            │   │
│  │  └─ Batch #3 ✓ Confirmed                            │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
           ▲                          ▲
           │                          │
   RPC Calls (ethers.js)         Block Explorer
           │                          │
           └──────────┬───────────────┘
                      │
        https://sepolia.etherscan.io
```

---

## 🔄 Complete Deployment Flow

```
START
  │
  ├─► Step 1: Get API Keys & Funds
  │   ├─ Infura Project ID
  │   ├─ Etherscan API Key
  │   └─ 0.5+ Sepolia ETH
  │
  ├─► Step 2: Create .env File
  │   └─ PRIVATE_KEY, SEPOLIA_RPC_URL, ETHERSCAN_API_KEY
  │
  ├─► Step 3: Install Dependencies
  │   ├─ npm install (root)
  │   └─ npm install (frontend/)
  │
  ├─► Step 4: Deploy Contract
  │   ├─ npx hardhat compile
  │   └─ npx hardhat run scripts/deploy.js --network sepolia
  │       └─ Returns: 0x... (Contract Address)
  │
  ├─► Step 5: Update Frontend Config
  │   └─ Set CONTRACT_ADDRESS in config.js
  │
  ├─► Step 6: Grant Roles
  │   └─ npx hardhat run scripts/sepolia-grant-roles.js
  │
  ├─► Step 7: Start Frontend
  │   ├─ cd frontend && npm start
  │   └─ Opens: http://localhost:3000
  │
  ├─► Step 8: Connect MetaMask
  │   ├─ Click "Connect Wallet"
  │   └─ Approve in MetaMask popup
  │
  └─► Step 9: Test & Verify
      ├─ Create batches
      ├─ Move through supply chain
      └─ Check transactions on Etherscan
      
SUCCESS ✓
```

---

## 📋 File Structure Overview

```
Halal Wagyu Chain/
│
├── .env (CREATE THIS - NOT COMMITTED)
│   ├─ PRIVATE_KEY=0x...
│   ├─ SEPOLIA_RPC_URL=https://...
│   └─ ETHERSCAN_API_KEY=...
│
├── hardhat.config.js (ALREADY SET UP)
│   └─ Networks configured for sepolia
│
├── contracts/
│   └── HalalWagyuChain.sol
│       └─ Main smart contract
│
├── scripts/
│   ├── deploy.js (ALREADY EXISTS)
│   │   └─ Deploys contract to network
│   └── sepolia-grant-roles.js (CREATE THIS)
│       └─ Grants roles to your address
│
├── frontend/
│   ├── package.json
│   │   └─ Dependencies installed
│   └── src/
│       └── contracts/
│           └── config.js
│               └─ UPDATE: CONTRACT_ADDRESS
│
└── docs/
    ├── SEPOLIA_GUIDE.md (Detailed)
    ├── SEPOLIA_STEP_BY_STEP.md (This guide)
    └── SEPOLIA_CHECKLIST.md (Progress tracking)
```

---

## 🔐 .env File Template

```
┌─────────────────────────────────────────────────────┐
│  FILE: .env (Root Directory)                        │
│  STATUS: DO NOT COMMIT TO GIT                       │
├─────────────────────────────────────────────────────┤
│                                                     │
│  # Your MetaMask Private Key (from Account Details)│
│  PRIVATE_KEY=0xabc123def456ghi789jkl012mnopqrstu  │
│              vwxyzabcdefghijklmnopqrstuvwxyzabc  │
│                                                     │
│  # Infura RPC URL (from Infura Project)            │
│  SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/    │
│                  abc123def456ghi789jkl012mno      │
│                                                     │
│  # Etherscan API Key (from Etherscan Account)      │
│  ETHERSCAN_API_KEY=ABC123DEF456GHI789JKL012MNO    │
│                                                     │
│  # Optional: Enable gas reporting                  │
│  REPORT_GAS=true                                    │
│                                                     │
└─────────────────────────────────────────────────────┘

⚠️  SECURITY REMINDERS:
    • NEVER share private key
    • NEVER commit .env to GitHub
    • NEVER push to public repositories
    • Keep safe, treat like password
```

---

## 📱 MetaMask Network Setup

```
BEFORE:                          AFTER:
┌──────────────────┐            ┌──────────────────┐
│  MetaMask        │            │  MetaMask        │
│                  │            │                  │
│  Network:        │            │  Network:        │
│  ┌────────────┐  │            │  ┌────────────┐  │
│  │ Mainnet ▼  │  │     →      │  │ Sepolia ▼  │  │
│  └────────────┘  │            │  └────────────┘  │
│                  │            │                  │
│  Balance: 0      │            │  Balance: 0.5    │
│                  │            │  ETH on Sepolia  │
│  Chain: 1        │            │  Chain: 11155111 │
│                  │            │                  │
└──────────────────┘            └──────────────────┘

SWITCH STEPS:
1. Click Network Dropdown (top of MetaMask)
2. Look for "Sepolia Test Network"
3. If not found:
   - Click "Add network"
   - Fill in details (see SEPOLIA_GUIDE.md)
4. Click "Switch to Sepolia"
```

---

## 🚀 Deployment Process Timeline

```
Time        Activity                          Status
────────────────────────────────────────────────────
0:00        Start
            │
0:02        Get Infura API Key                ✓ Takes 2 min
            │
0:05        Get Etherscan API Key             ✓ Takes 3 min
            │
0:10        Create .env file                  ✓ Takes 2 min
            │
0:12        npm install                       ✓ Takes 3 min
            │
0:15        npm install (frontend/)           ✓ Takes 3 min
            │
0:18        Get Sepolia ETH (from faucet)     ⏳ Takes 2-5 min
            │
0:23        Compile contract                  ✓ Takes 1 min
            │  npx hardhat compile
            │
0:24        Deploy contract                   ⏳ Takes 2-3 min
            │  npx hardhat run deploy.js
            │
0:27        Update config.js                  ✓ Takes 1 min
            │  Set CONTRACT_ADDRESS
            │
0:28        Grant roles to wallet             ⏳ Takes 2-3 min
            │  npx hardhat run grant-roles.js
            │
0:31        Start frontend                    ✓ Takes 1 min
            │  npm start
            │
0:32        Connect wallet                    ✓ Takes 1 min
            │  Click "Connect Wallet"
            │
0:33        Create first batch                ⏳ Takes 1-2 min
            │  Test transaction
            │
0:35        Verify on Etherscan               ✓ Takes 1 min
            │  Check transaction
            │
0:36        ✓ COMPLETE!
            
Total Time: ~35-45 minutes
```

---

## 💰 Gas Cost Estimation

```
┌────────────────────────────────────────────────────┐
│  SEPOLIA TESTNET - NO REAL COST                    │
├────────────────────────────────────────────────────┤
│                                                    │
│  Deployment:  ~0.02 Sepolia ETH = $0 USD          │
│  Per Transaction: ~0.001 Sepolia ETH = $0 USD      │
│  Total Cost: FREE ✓                                │
│                                                    │
│  Faucet gives: 0.5 Sepolia ETH (FREE)              │
│  Enough for: ~500 transactions!                    │
│                                                    │
└────────────────────────────────────────────────────┘

Real Mainnet Cost (for reference):
├─ Deployment:  ~$50-300 USD
├─ Per Transaction: ~$1-50 USD
└─ Total Cost: EXPENSIVE ⚠️

That's why we use TESTNET first! 🎯
```

---

## 🔗 Data Flow Diagram

```
┌──────────────────────────────────────────────────────────┐
│                    USER BROWSER                          │
│  http://localhost:3000                                   │
│                                                          │
│  ┌─────────────────────────────────────────────┐        │
│  │  React Frontend (Halal Wagyu dApp)          │        │
│  │  - User creates batch                       │        │
│  │  - Fills form with product details          │        │
│  │  - Clicks "Create Batch" button             │        │
│  └─────────────────────────────────────────────┘        │
│                      │                                    │
│                      ▼                                    │
│  ┌─────────────────────────────────────────────┐        │
│  │  web3Service.js (ethers.js library)         │        │
│  │  - Calls contract.createBatch(...)          │        │
│  │  - Signs transaction with private key       │        │
│  │  - Sends to blockchain network              │        │
│  └─────────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────────┘
                      │
                      │ HTTPS/JSON-RPC
                      │
┌──────────────────────────────────────────────────────────┐
│                    INFURA RPC SERVER                     │
│  https://sepolia.infura.io/v3/YOUR_PROJECT_ID           │
│                                                          │
│  - Validates transaction                                 │
│  - Routes to Sepolia network                             │
│  - Returns transaction receipt                           │
└──────────────────────────────────────────────────────────┘
                      │
                      │ Propagates Transaction
                      │
┌──────────────────────────────────────────────────────────┐
│                  SEPOLIA TESTNET                         │
│                                                          │
│  ┌────────────────────────────────────────────┐         │
│  │ Validator Nodes                            │         │
│  │  - Receive transaction                     │         │
│  │  - Validate signature                      │         │
│  │  - Execute contract function               │         │
│  │  - Include in new block                    │         │
│  └────────────────────────────────────────────┘         │
│                      │                                    │
│                      ▼                                    │
│  ┌────────────────────────────────────────────┐         │
│  │ Blockchain State Updated                   │         │
│  │  - New batch stored                        │         │
│  │  - Event emitted: "BatchCreated"           │         │
│  │  - Transaction finalized                   │         │
│  └────────────────────────────────────────────┘         │
└──────────────────────────────────────────────────────────┘
                      │
                      │ Transaction confirmed
                      │
┌──────────────────────────────────────────────────────────┐
│              ETHERSCAN BLOCK EXPLORER                    │
│  https://sepolia.etherscan.io                            │
│                                                          │
│  Transaction Hash: 0xabc123...                           │
│  Status: ✓ Success                                       │
│  Block: 5234567                                          │
│  Gas Used: 125000                                        │
└──────────────────────────────────────────────────────────┘
                      │
                      │ User can verify
                      │
┌──────────────────────────────────────────────────────────┐
│                    USER BROWSER                          │
│  - Toast notification: "Batch created!"                  │
│  - Transaction hash displayed                            │
│  - Link to Etherscan provided                            │
│  - Batch appears in dashboard                            │
└──────────────────────────────────────────────────────────┘
```

---

## 📊 Component Interaction

```
┌─────────────────────────────────────────────────────────┐
│                   REACT FRONTEND                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐          │
│  │  App.js  │─→│ Dashboard│─→│ web3Service  │          │
│  │ Connect  │  │ Component │  │   (ethers.js)│          │
│  │ Wallet   │  │ Create   │  │ Contract     │          │
│  │ & Role   │  │ Batch    │  │ Interaction  │          │
│  └──────────┘  └──────────┘  └──────────────┘          │
│                                      │                   │
│                                      │                   │
│  .env (Local Config)                 │                   │
│  ├─ CONTRACT_ADDRESS ────────────────┼──→ config.js    │
│  ├─ NETWORK_CONFIG ─────────────────┘                  │
│  └─ ROLES ────────────────────────────→ Validate user  │
└─────────────────────────────────────────────────────────┘
                     │
                     │ Calls
                     ▼
┌─────────────────────────────────────────────────────────┐
│              METAMASK (Browser Extension)               │
│  ├─ Signs transactions with PRIVATE_KEY                │
│  ├─ Approves user actions                              │
│  ├─ Manages wallet balance                             │
│  └─ Handles network switching                          │
└─────────────────────────────────────────────────────────┘
                     │
                     │ Sends TX
                     ▼
┌─────────────────────────────────────────────────────────┐
│           SEPOLIA NETWORK (via Infura)                 │
│  ├─ HalalWagyuChain.sol smart contract                 │
│  ├─ Storage (batches, roles, events)                   │
│  ├─ Gas costs (~0.001 ETH per transaction)             │
│  └─ Transaction finality (~15 seconds)                 │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ Success Indicators

When everything is working correctly, you'll see:

```
✓ Frontend loads at http://localhost:3000
  └─ No console errors (F12 → Console)

✓ MetaMask connects and shows Sepolia network
  └─ Balance: 0.5+ ETH
  └─ Status: "Connected"

✓ You have all 5 roles available
  └─ FARMER, SLAUGHTERHOUSE, AUTHORITY, DISTRIBUTOR, RETAILER

✓ Can create batches without errors
  └─ MetaMask popup appears for signing
  └─ Transaction completes in 15-30 seconds
  └─ Toast notification: "Batch created successfully!"

✓ Transaction visible on Etherscan
  └─ Go to https://sepolia.etherscan.io
  └─ Search transaction hash
  └─ Status shows "Success" ✓

✓ Batch data persists in contract
  └─ Can search and view batch info
  └─ Supply chain journey displays
  └─ All transformations work correctly
```

---

## 🎯 Troubleshooting Visual Aid

```
Problem Screen?
    │
    ├─→ Blank/White Screen
    │   └─ F12 → Console → Check errors
    │       ├─ Contract not initialized?
    │       │  └─ Check CONTRACT_ADDRESS in config.js
    │       ├─ Web3 not working?
    │       │  └─ Check MetaMask is connected
    │       └─ Network error?
    │           └─ Check Infura RPC URL
    │
    ├─→ MetaMask Won't Connect
    │   └─ Wrong network selected?
    │       └─ Switch to Sepolia in MetaMask dropdown
    │   └─ No ETH balance?
    │       └─ Get more from faucet: https://sepoliafaucet.com
    │   └─ Wrong account?
    │       └─ Make sure you have Sepolia ETH on correct account
    │
    ├─→ Transaction Fails
    │   └─ Insufficient balance?
    │       └─ Get more Sepolia ETH from faucet
    │   └─ Wrong contract address?
    │       └─ Verify address in config.js matches deployed address
    │   └─ Roles not granted?
    │       └─ Run sepolia-grant-roles.js script again
    │   └─ Private key missing?
    │       └─ Check .env file has PRIVATE_KEY=0x...
    │
    └─→ Everything Frozen
        └─ Frontend hanging?
            └─ Restart: Ctrl+C → npm start
        └─ Transaction stuck?
            └─ Check Etherscan status
            └─ Try again with fresh MetaMask

Not sure? Always check:
✓ .env file exists and has 3 keys
✓ CONTRACT_ADDRESS in config.js is correct
✓ MetaMask is on Sepolia network
✓ You have 0.5+ ETH balance
✓ F12 console for error messages
```

---

**Ready to deploy?** Follow [SEPOLIA_STEP_BY_STEP.md](SEPOLIA_STEP_BY_STEP.md) for detailed commands!

*Last Updated: January 16, 2026* 🚀
