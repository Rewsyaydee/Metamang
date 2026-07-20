# 🧪 Complete Testing Guide - All Dashboards

## ✅ Implementation Status
All 5 role-based dashboards with full functionality are now live in `metamang.html`!

## 📡 Services Running
- **Hardhat Node**: http://127.0.0.1:8545 (Chain ID: 31337)
- **Web Interface**: http://localhost:8080/metamang.html
- **Contract Address**: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

## 🧑‍💼 Test Accounts
```
Admin (Account #0):
Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Farmer (Account #1):
Address: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d

Authority (Account #2):
Address: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
Private Key: 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a

Slaughterhouse/Distributor (Account #3):
Address: 0x90F79bf6EB2c4f870365E785982E1f101E93b906
Private Key: 0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6

Retailer (Account #4):
Address: 0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65
Private Key: 0x47e179ec197488593b187f80a00eb0da91f1b9d0b13f8733639f19c30a34926a
```

## 📋 Testing Workflow

### 1️⃣ ADMIN: Grant Roles
1. Open http://localhost:8080/metamang.html
2. Connect MetaMask with **Admin Account #0**
3. You'll auto-see **Admin Dashboard** with orange glow on Admin in sidebar
4. Grant roles to all accounts:
   - **PRODUCER** role → `0x70997970C51812dc3A010C7d01b50e0d17dc79C8` (Farmer)
   - **AUTHORITY** role → `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC` (Authority)
   - **DISTRIBUTOR** role → `0x90F79bf6EB2c4f870365E785982E1f101E93b906` (Slaughterhouse)
5. Check **Recent Ledger Events** section for confirmed transactions
6. Click **DISCONNECT WALLET** in top-right

### 2️⃣ FARMER: Create & Transfer Batch
1. Click MetaMask extension → Switch to **Account #1** (Farmer)
2. Click **CONNECT WALLET** → Approve connection
3. Page auto-switches to **Farmer Dashboard** (green sidebar glow)
4. **Create New Batch**:
   - Batch ID: `BATCH-001`
   - Product Name: `Wagyu A5 Ribeye`
   - Click **CREATE BATCH ON-CHAIN** → Approve MetaMask
   - Wait for ✅ success message
5. **Transfer Batch** (optional):
   - Batch ID: `BATCH-001`
   - New Owner: `0x90F79bf6EB2c4f870365E785982E1f101E93b906` (Slaughterhouse)
   - Click **TRANSFER OWNERSHIP** → Approve MetaMask
6. Click **DISCONNECT WALLET**

### 3️⃣ AUTHORITY: Issue Halal Certificate
1. Switch MetaMask to **Account #2** (Authority)
2. Click **CONNECT WALLET** → Approves
3. Page auto-switches to **Authority Dashboard** (blue sidebar glow)
4. **Issue Certificate**:
   - Batch ID: `BATCH-001`
   - Certificate Hash: `Qm...` (enter any IPFS hash like `QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG`)
   - Click **ISSUE CERTIFICATE** → Approve MetaMask
   - Wait for ✅ confirmation
5. Click **DISCONNECT WALLET**

### 4️⃣ SLAUGHTERHOUSE: Update Status & Transfer
1. Switch MetaMask to **Account #3** (Slaughterhouse)
2. Click **CONNECT WALLET**
3. Page auto-switches to **Slaughterhouse Dashboard** (purple sidebar glow)
4. **Update Status**:
   - Batch ID: `BATCH-001`
   - New Status: Select `In Transit` (2)
   - Click **UPDATE STATUS** → Approve MetaMask
5. **Transfer to Retailer**:
   - Batch ID: `BATCH-001`
   - Retailer Address: `0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65`
   - Click **TRANSFER TO RETAILER** → Approve MetaMask
6. Click **DISCONNECT WALLET**

### 5️⃣ CONSUMER: Track Batch (No role needed!)
1. Switch MetaMask to **ANY account** (consumers don't need roles)
2. Click **CONNECT WALLET**
3. Click **CONSUMER** in sidebar (orange glow appears)
4. **Track Batch**:
   - Batch ID: `BATCH-001`
   - Click **TRACK BATCH** → No MetaMask needed (read-only)
5. View complete batch information:
   - Batch ID, Product Name
   - Original Producer address
   - Current Owner address
   - Current Status (e.g., "In Transit")
   - Halal Certificate Hash
   - Creation Timestamp

## 🎨 UI Features Implemented

### Navigation Bar
- **Left**: MetaMask logo + "HALAL WAGYU CHAIN" title
- **Center**: Current account address (orange badge) - shows `0xf39F...2266` format
- **Right**: 
  - **CONNECT WALLET** button (hidden when connected)
  - **DISCONNECT WALLET** button (hidden when disconnected)

### Sidebar (Left Panel)
- **Dynamic Role Detection**: Only shows roles you have
- **Active Glow**: Orange shadow on active dashboard
- **5 Role Options**:
  - 👑 ADMIN - Grant roles
  - 🌾 PRODUCER - Create/transfer batches
  - ✅ AUTHORITY - Issue certificates
  - 🏭 SLAUGHTERHOUSE - Update status/transfer
  - 👤 CONSUMER - Track batches (always visible)

### Dashboard Panels
Each dashboard has:
- Crystal glass morphism background
- Orange stratified borders
- Real-time status updates (⏳ pending, ✅ success, ❌ error)
- Input validation
- Transaction confirmation via MetaMask

### Recent Ledger Events
- Shows last 5 transactions
- Real-time updates after each transaction
- Color-coded: Green (success), Red (failed)
- Displays: Action, Status, Timestamp

## 🐛 Troubleshooting

### "Wallet not connected"
- Refresh page with Ctrl+Shift+R (hard refresh)
- Check MetaMask is on **Localhost 8545** network
- Re-import account if needed

### "Transaction failed"
- Ensure account has ETH (check balance in MetaMask)
- Verify you have the correct role for the action
- Check Hardhat node is still running (terminal should show logs)

### "Batch not found" (Consumer tracking)
- Ensure batch was created first by farmer
- Check batch ID spelling (case-sensitive)
- Verify transaction was mined (check Recent Ledger Events)

### Dashboard not switching
- Hard refresh page (Ctrl+Shift+R)
- Disconnect and reconnect wallet
- Check browser console (F12) for errors

### Role not showing in sidebar
- Ensure admin granted the role correctly
- Disconnect and reconnect wallet to refresh role detection
- Check Recent Ledger Events for successful role grant transaction

## 📊 Contract Functions Used

| Dashboard | Function | Parameters | Description |
|-----------|----------|------------|-------------|
| Admin | `grantRole()` | role hash, address | Grant PRODUCER/AUTHORITY/DISTRIBUTOR role |
| Farmer | `createBatch()` | batchId, productName | Create new batch on-chain |
| Farmer | `transferBatch()` | batchId, newOwner | Transfer ownership |
| Authority | `setHalalCertificate()` | batchId, certHash | Issue halal certificate with IPFS hash |
| Slaughterhouse | `updateStatus()` | batchId, newStatus (uint8) | Update batch status (0-4) |
| Slaughterhouse | `transferBatch()` | batchId, newOwner | Transfer to retailer |
| Consumer | `getBatch()` | batchId | Read batch info (returns 8 values) |

## 🚀 Next Steps (Optional)

### Deploy to Sepolia Testnet
1. Get Sepolia ETH from faucet
2. Update `hardhat.config.js` with Sepolia RPC
3. Deploy contract: `npx hardhat run scripts/deploy.js --network sepolia`
4. Update CONTRACT_ADDRESS in metamang.html
5. Change MetaMask network to Sepolia

### Add More Features
- Event listeners for real-time batch updates
- Batch history timeline visualization
- QR code generation for batch IDs
- File upload for certificate documents
- Multi-language support

## ✨ Success Criteria
- ✅ Admin can grant all 4 roles
- ✅ Farmer can create batches and transfer ownership
- ✅ Authority can issue halal certificates
- ✅ Slaughterhouse can update status and transfer to retailers
- ✅ Consumers can track any batch without needing roles
- ✅ All transactions appear in Recent Ledger Events
- ✅ Sidebar dynamically shows only available roles
- ✅ Dashboard auto-switches based on highest priority role

**Congratulations! Your complete Halal Wagyu Supply Chain dApp is ready! 🎉**
