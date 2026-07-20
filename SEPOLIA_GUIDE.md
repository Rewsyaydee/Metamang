# 🌐 Sepolia Testnet Deployment Guide

Complete step-by-step instructions to deploy and run the Halal Wagyu Supply Chain dApp on Sepolia testnet.

---

## 📋 Prerequisites Checklist

Before starting, ensure you have:
- [ ] Node.js v16+ installed
- [ ] MetaMask installed and set up
- [ ] Sepolia ETH in your wallet (get from https://sepoliafaucet.com/)
- [ ] Infura account with API key (https://infura.io)
- [ ] Etherscan API key (https://etherscan.io/apis)
- [ ] VS Code or code editor
- [ ] This repository cloned locally

**Estimated Time:** 30-45 minutes
**Cost:** Free (using testnet)

---

## Step 1️⃣: Get Required API Keys & Test ETH

### 1.1 Create Infura Account

1. Go to https://infura.io
2. Sign up or log in
3. Create a new project
4. Select **Sepolia** as the network
5. Copy your **Project ID** (you'll need this as `YOUR_INFURA_KEY`)

### 1.2 Get Etherscan API Key

1. Go to https://etherscan.io/apis
2. Sign up or log in
3. Create a new API key
4. Copy it (you'll need this as `YOUR_ETHERSCAN_KEY`)

### 1.3 Fund Your Wallet with Sepolia ETH

1. Get your MetaMask wallet address (click account icon)
2. Go to https://sepoliafaucet.com
3. Paste your address
4. Request testnet ETH
5. Wait 1-2 minutes for funds to arrive in MetaMask

**💡 Tip:** Keep at least 0.1 ETH for deployment + transaction fees

---

## Step 2️⃣: Configure Environment Variables

### 2.1 Create .env File

From project root:

```bash
# Copy the example file
cp .env.example .env
```

### 2.2 Edit .env File

Open `.env` and fill in:

```env
PRIVATE_KEY=your_metamask_private_key_here
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
```

**How to get your private key:**
1. Open MetaMask
2. Click account icon (top right)
3. Click 3 dots menu → Account Details
4. Click "Export Private Key"
5. Enter your password
6. Copy the private key and paste into `.env`

⚠️ **SECURITY WARNING:**
- **NEVER** share your private key
- **NEVER** commit `.env` to git
- **NEVER** push to GitHub
- This is production equivalent - treat with care!

### 2.3 Verify .env is in .gitignore

Check that `.gitignore` includes `.env`:

```bash
cat .gitignore | grep .env
```

Should show `.env` in the output.

---

## Step 3️⃣: Install & Test

### 3.1 Install Dependencies

```bash
# Install backend
npm install

# Install frontend
cd frontend
npm install
cd ..
```

### 3.2 Run Tests

```bash
npm test
```

Expected output:
```
  HalalWagyuChain - Supply Chain Management Tests
    ✓ Role-based access control
    ✓ Batch creation and management
    ✓ End-to-end supply chain flow

  3 passing (6s)
```

✅ If all tests pass, you're ready for deployment!

---

## Step 4️⃣: Deploy to Sepolia Testnet

### 4.1 Deploy Smart Contract

```bash
npm run deploy
```

**Expected output:**
```
Deploying HalalWagyuChain to Sepolia...
✅ HalalWagyuChain deployed to: 0xABC123...789XYZ
Contract Address: 0xABC123...789XYZ
```

**Save this address!** You'll need it for the frontend.

### 4.2 Verify Deployment

Check Sepolia Etherscan to confirm:
```
https://sepolia.etherscan.io/address/0xABC123...789XYZ
```

Should show:
- Contract created
- Your account as creator
- Transaction hash

---

## Step 5️⃣: Update Frontend with Contract Address

### 5.1 Edit metamang.html

Open `frontend/metamang.html` and find line ~710:

```javascript
const CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
```

Replace with your deployed address:

```javascript
const CONTRACT_ADDRESS = '0xABC123...789XYZ';  // Your contract address from Step 4
```

### 5.2 Save the File

Ctrl+S to save.

---

## Step 6️⃣: Start Frontend Server

### Terminal: Start HTTP Server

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

Open browser to: **http://localhost:8080/metamang.html**

---

## Step 7️⃣: Connect MetaMask to Sepolia

### 7.1 Switch Network in MetaMask

1. Click network dropdown (top left of MetaMask)
2. Select **Sepolia**
3. If not visible, click **Add network** and enter:
   - **Name:** Sepolia
   - **RPC URL:** `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
   - **Chain ID:** 11155111
   - **Symbol:** ETH
   - **Block Explorer:** https://sepolia.etherscan.io

### 7.2 Connect dApp

1. Refresh http://localhost:8080/metamang.html
2. Click **"Connect MetaMask"** button
3. Approve the connection
4. ✅ You're connected to Sepolia!

---

## Step 8️⃣: Grant Roles & Test

### 8.1 Grant Admin Role

You (the deployer) should already be admin. Verify:
- Admin Dashboard should appear in sidebar
- "Access Control" section visible

### 8.2 Grant Roles to Test Accounts

Using the Admin Dashboard:

1. Enter wallet address to grant role to
2. Select role from dropdown:
   - FARMER
   - SLAUGHTERHOUSE
   - AUTHORITY
   - DISTRIBUTOR
   - RETAILER
3. Click **GRANT PERMISSIONED ACCESS**
4. Confirm transaction in MetaMask
5. Wait for confirmation

### 8.3 Test with Multiple Accounts

In MetaMask, click account icon and create test accounts (or import via private key):

**Account Setup:**
```
Account 1: ADMIN (you)
Account 2: FARMER
Account 3: SLAUGHTERHOUSE
Account 4: AUTHORITY
Account 5: DISTRIBUTOR
Account 6: RETAILER
```

---

## Step 9️⃣: Run Full Workflow

### Complete Supply Chain Flow

**1. Switch to Farmer Account**
   - Click MetaMask account dropdown
   - Select farmer account
   - Refresh page
   - Farmer Portal should load

**2. Create Batch**
   - Batch ID: `BATCH-WAGYU-SEPOLIA-001`
   - Product: `Premium Halal Wagyu A5`
   - Click **CREATE BATCH ON-CHAIN**
   - Confirm in MetaMask
   - Wait for confirmation (1-2 min)

**3. Transfer to Slaughterhouse**
   - Batch ID: `BATCH-WAGYU-SEPOLIA-001`
   - Recipient: Slaughterhouse address
   - Click **TRANSFER BATCH**
   - Wait for confirmation

**4. Switch to Slaughterhouse**
   - Update Status to "In Transit"
   - Click **UPDATE STATUS**
   - Confirm

**5. Switch to Authority**
   - Issue Certificate
   - Batch ID: `BATCH-WAGYU-SEPOLIA-001`
   - Certificate Hash: `QmExample123456789`
   - Click **ISSUE HALAL CERTIFICATE**
   - Confirm

**6. Switch to Distributor**
   - Transfer to Retailer
   - Batch ID: `BATCH-WAGYU-SEPOLIA-001`
   - Retailer address
   - Click **TRANSFER TO RETAILER**
   - Confirm

**7. Switch to Any Account**
   - Click **CONSUMER VIEW**
   - Enter: `BATCH-WAGYU-SEPOLIA-001`
   - Click **TRACK BATCH**
   - ✅ See full supply chain!

---

## Step 🔟: Verify on Etherscan

### View Your Contract

Go to:
```
https://sepolia.etherscan.io/address/0xYOUR_CONTRACT_ADDRESS
```

### Verify Contract Source Code (Optional)

This allows anyone to view your code:

```bash
npx hardhat verify --network sepolia 0xYOUR_CONTRACT_ADDRESS
```

---

## 🐛 Troubleshooting

### Problem: "Insufficient funds for gas * price + value"

**Solution:** 
- Get more Sepolia ETH from https://sepoliafaucet.com
- Or try other faucets:
  - https://www.alchemy.com/faucets/sepolia
  - https://faucets.chain.link/sepolia

### Problem: "Invalid JSON RPC response"

**Solution:**
- Check your Infura RPC URL is correct
- Verify API key is valid
- Check `.env` file has correct key

### Problem: "Contract not found at address"

**Solution:**
- Verify contract address is correct in `.env`
- Check address on Etherscan - should show "Contract Creation"
- Ensure you used correct network in deployment

### Problem: MetaMask shows "Wrong Network"

**Solution:**
- Click dropdown → Select **Sepolia**
- If Sepolia not showing, add it manually:
  - RPC: https://sepolia.infura.io/v3/YOUR_KEY
  - Chain ID: 11155111
  - Explorer: https://sepolia.etherscan.io

### Problem: Transaction fails with "out of gas"

**Solution:**
- Increase gas limit in MetaMask before confirming
- Or wait and retry
- Ensure you have enough Sepolia ETH

### Problem: "Insufficient allowance" error

**Solution:**
- Only appears with ERC20 tokens (not relevant for this project)
- Check you're granting roles correctly

### Problem: Role not showing in sidebar

**Solution:**
- Role was granted? Check Admin Dashboard
- Refresh page after role is granted
- Switch accounts and back
- Hard refresh: Ctrl+Shift+R

---

## 📊 Monitoring Your Contracts

### Check Transaction Status

All transactions visible on Etherscan:
```
https://sepolia.etherscan.io/tx/0xTRANSACTION_HASH
```

### View All Your Contracts

```
https://sepolia.etherscan.io/address/0xYOUR_WALLET_ADDRESS
```

Shows all contracts deployed by your wallet.

### View Batch Events

Search for your Batch ID in Etherscan to see all events:
```
https://sepolia.etherscan.io/address/0xCONTRACT_ADDRESS#events
```

---

## 🚀 Advanced: Permanent Frontend Deployment

### Host on Vercel (Free)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Set environment variable `REACT_APP_CONTRACT_ADDRESS`
5. Deploy
6. Access from anywhere!

### Host on Netlify (Free)

1. Connect GitHub account
2. Select your repository
3. Build command: `cd frontend && npm install`
4. Publish directory: `frontend`
5. Deploy

---

## 📈 Next Steps

After successful deployment:

1. **Invite Team Members** - Grant roles to other addresses
2. **Add Real Data** - Use actual product information
3. **Monitor Transactions** - Watch Etherscan for all activities
4. **Scale Up** - Add more batches and users
5. **Deploy to Mainnet** - When ready for production (costs real ETH!)

---

## 💾 Backup Important Information

Save these somewhere safe:

```
Contract Address: 0x_________________
Deployer Address: 0x________________
Infura Project ID: ___________________
Etherscan API Key: ___________________
Private Key: (KEEP SECRET!)
```

---

## 🎓 Useful Links

- **Sepolia Faucet:** https://sepoliafaucet.com
- **Sepolia Explorer:** https://sepolia.etherscan.io
- **Infura Dashboard:** https://infura.io/dashboard
- **Etherscan API:** https://etherscan.io/apis
- **Hardhat Docs:** https://hardhat.org
- **ethers.js v6:** https://docs.ethers.org/v6

---

## ✅ Success Indicators

You've successfully deployed to Sepolia when:

- [ ] Contract deployed and visible on Etherscan
- [ ] MetaMask connected to Sepolia network
- [ ] Frontend loads at localhost:8080/metamang.html
- [ ] "Connect MetaMask" button works
- [ ] Can grant roles from Admin Dashboard
- [ ] Can create batch as Farmer
- [ ] Transactions appear on Etherscan
- [ ] Can track batch as Consumer
- [ ] All 6 dashboards accessible via role switching

---

**🎉 Congratulations! Your dApp is live on Sepolia!**

Built with ❤️ by **Metamang Group**  
CSCI 4312 - January 2026
