# 🚀 Step-by-Step Guide: Run on Sepolia Testnet

A complete walkthrough to deploy and run the Halal Wagyu Chain dApp on Sepolia testnet.

---

## 📋 What You'll Need

- ✅ MetaMask wallet (installed as browser extension)
- ✅ Sepolia ETH (testnet funds - FREE)
- ✅ Infura API Key (free account)
- ✅ Etherscan API Key (free account)
- ✅ Node.js v16+ installed
- ⏱️ Time: ~45 minutes

---

## 🔑 STEP 1: Get API Keys & Testnet ETH (10 minutes)

### 1.1 Get Infura API Key

```
1. Go to https://infura.io
2. Click "Sign Up" (or log in if you have account)
3. Complete email verification
4. Create new project:
   - Name: "Halal Wagyu Chain"
   - Network: Ethereum
5. Go to SETTINGS tab
6. Copy Project ID under "Endpoints"
   Example: abc123def456ghi789jkl012
7. This is your SEPOLIA_RPC_URL
   Full URL: https://sepolia.infura.io/v3/YOUR_PROJECT_ID
```

### 1.2 Get Etherscan API Key

```
1. Go to https://etherscan.io/apis
2. Click "Sign Up" (or log in)
3. Complete email verification
4. Scroll to "API Keys" section
5. Create new API key:
   - App Name: "Halal Wagyu Chain"
6. Copy the API Key
7. This is your ETHERSCAN_API_KEY
```

### 1.3 Get Sepolia ETH (Testnet Funds)

```
1. Open MetaMask
2. Click account icon (top right)
3. Copy your wallet address
4. Go to https://sepoliafaucet.com
5. Paste your address
6. Click "Send me ETH"
7. Wait 1-2 minutes
8. You should see 0.5 ETH in MetaMask (Sepolia network)

💡 NEED MORE ETH?
   - Alchemy Faucet: https://www.alchemy.com/faucets/ethereum-sepolia
   - Paradigm Faucet: https://faucet.paradigm.xyz/
```

---

## 🔐 STEP 2: Create .env File (5 minutes)

### 2.1 Get Your Private Key from MetaMask

```
1. Open MetaMask
2. Click account icon (top right)
3. Click 3 dots menu (⋮)
4. Click "Account Details"
5. Click "Export Private Key"
6. Enter your MetaMask password
7. Copy the private key (starts with 0x)
   Example: 0xabc123def456ghi789jkl012mnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz
```

### 2.2 Create .env File

**In VS Code:**

```
1. Right-click in project root folder
2. Create file: .env
3. Paste this content:
```

```env
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_API_KEY
```

**Replace:**
- `YOUR_PRIVATE_KEY_HERE` → Your MetaMask private key
- `YOUR_INFURA_KEY` → Infura Project ID
- `YOUR_ETHERSCAN_API_KEY` → Etherscan API Key

**Example:**
```env
PRIVATE_KEY=0xabc123def456ghi789jkl012mnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/proj_abc123def456
ETHERSCAN_API_KEY=ABC123DEF456GHI789JKL012MNO
```

### 2.3 Verify .env is Ignored

Check that `.env` is in `.gitignore`:

```bash
cat .gitignore
```

Should show `.env` in the list.

---

## 📦 STEP 3: Install Dependencies (3 minutes)

Open PowerShell in project root and run:

```powershell
# Install main dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

---

## 🚀 STEP 4: Deploy Smart Contract to Sepolia (15 minutes)

### 4.1 Compile the Contract

```powershell
npx hardhat compile
```

**Expected output:**
```
Compiled 1 Solidity file successfully
```

### 4.2 Deploy to Sepolia

```powershell
npx hardhat run scripts/deploy.js --network sepolia
```

**This will:**
1. Take 30-60 seconds
2. Show deployment progress
3. Output contract address

**Expected output:**
```
Contract deployed to: 0x1234567890abcdef1234567890abcdef12345678
```

### 4.3 Save Contract Address

**Copy the contract address** (0x1234567890...)

---

## 📝 STEP 5: Update Frontend Configuration (5 minutes)

### 5.1 Update config.js

Open: `frontend/src/contracts/config.js`

Find this line:
```javascript
export const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || '';
```

Replace with your contract address:
```javascript
export const CONTRACT_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
```

### 5.2 Update Network Config

Verify that Sepolia config is present (should be already):

```javascript
export const NETWORK_CONFIG = {
  sepolia: {
    chainId: '0xaa36a7',
    chainName: 'Sepolia Test Network',
    rpcUrls: ['https://rpc.sepolia.org'],
    blockExplorerUrls: ['https://sepolia.etherscan.io'],
    nativeCurrency: {
      name: 'Sepolia ETH',
      symbol: 'ETH',
      decimals: 18
    }
  },
  // ... rest of config
};
```

---

## 🌐 STEP 6: Setup MetaMask for Sepolia (2 minutes)

### 6.1 Switch to Sepolia Network

```
1. Open MetaMask
2. Click network dropdown (top of popup)
3. Click "Add network" or find "Sepolia Test Network"
4. If not present, add it:
   - Network Name: Sepolia Test Network
   - RPC URL: https://rpc.sepolia.org
   - Chain ID: 11155111
   - Currency: ETH
5. Click "Switch to Sepolia"
```

### 6.2 Verify You Have Sepolia ETH

In MetaMask, you should see:
```
Sepolia Test Network ✓
Balance: 0.5+ ETH
```

---

## ▶️ STEP 7: Grant Roles to Your Wallet (10 minutes)

### 7.1 Identify Your Wallet Address

```powershell
# Your wallet address is shown in MetaMask
# Example: 0xYourWalletAddress...
```

### 7.2 Create Role Assignment Script

Create `scripts/sepolia-grant-roles.js`:

```javascript
const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0x1234567890abcdef1234567890abcdef12345678"; // Your deployed address
  const YOUR_ADDRESS = "0xYourWalletAddressHere"; // Your MetaMask wallet
  
  const contract = await hre.ethers.getContractAt("HalalWagyuChain", CONTRACT_ADDRESS);
  
  console.log("Granting roles to:", YOUR_ADDRESS);
  
  // Grant all roles
  const roles = {
    FARMER: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('FARMER')),
    SLAUGHTERHOUSE: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('SLAUGHTERHOUSE')),
    AUTHORITY: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('AUTHORITY')),
    DISTRIBUTOR: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('DISTRIBUTOR')),
    RETAILER: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('RETAILER'))
  };
  
  for (const [roleName, roleHash] of Object.entries(roles)) {
    console.log(`Granting ${roleName}...`);
    const tx = await contract.grantRole(roleHash, YOUR_ADDRESS);
    await tx.wait();
    console.log(`✓ ${roleName} granted`);
  }
  
  console.log("All roles granted!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

### 7.3 Run the Script

```powershell
npx hardhat run scripts/sepolia-grant-roles.js --network sepolia
```

**Expected output:**
```
Granting roles to: 0xYourWalletAddressHere
Granting FARMER...
✓ FARMER granted
Granting SLAUGHTERHOUSE...
✓ SLAUGHTERHOUSE granted
... (etc for all roles)
All roles granted!
```

---

## 🎉 STEP 8: Start the Frontend (5 minutes)

### 8.1 Start the Frontend Server

```powershell
cd frontend
npm start
```

**Expected output:**
```
Starting up http-server, serving ./public
Hit CTRL-C to stop the server
http-server version: 14.1.1
...
Available on:
  http://127.0.0.1:3000
  http://192.168.x.x:3000
```

### 8.2 Open in Browser

```
1. Open: http://localhost:3000
2. You should see the Halal Wagyu Chain dApp
3. Click "Connect Wallet" button
4. MetaMask popup appears
5. Click "Connect" to approve
6. Wallet connects successfully
```

---

## ✅ STEP 9: Test on Sepolia (10 minutes)

### 9.1 Verify Connected Network

In MetaMask, you should see:
```
Sepolia Test Network (top dropdown)
Your address: 0x...
Balance: 0.5+ ETH
```

### 9.2 Select Your Role

In the dApp:
```
1. Click "Switch Role"
2. Select "Farmer"
3. Your roles should show all 5 roles
```

### 9.3 Create Your First Batch

**Farmer Dashboard:**
```
1. Enter Batch ID: BATCH-WAGYU-2026-001
2. Enter Product Name: Premium Halal Wagyu Beef
3. Click "Create Batch"
4. MetaMask pops up - click "Confirm"
5. Wait for transaction confirmation
6. See success message: "Batch created successfully!"
```

### 9.4 Check on Etherscan

```
1. Copy the transaction hash from the notification
2. Go to: https://sepolia.etherscan.io
3. Paste the transaction hash in search
4. Verify transaction status (Success/Pending)
5. See all transaction details
```

### 9.5 Test Full Supply Chain

```
Role Sequence:
1. FARMER: Create batch
2. SLAUGHTERHOUSE: Confirm slaughter
3. AUTHORITY: Set halal certificate
4. DISTRIBUTOR: Transfer to retailer + update status
5. RETAILER: Verify batch & check QR code
6. CONSUMER: Scan QR code & verify product
```

---

## 🔍 Troubleshooting

### Problem: "Contract not initialized"

**Solution:**
1. Check `CONTRACT_ADDRESS` in `frontend/src/contracts/config.js`
2. Verify address matches deployed contract
3. Restart frontend: `npm start`

### Problem: MetaMask shows "Wrong Network"

**Solution:**
1. Click MetaMask
2. Select "Sepolia Test Network" from dropdown
3. Refresh browser page

### Problem: "Insufficient balance for gas"

**Solution:**
1. Get more Sepolia ETH from faucet
2. Use Alchemy faucet: https://www.alchemy.com/faucets/ethereum-sepolia
3. Wait 5 minutes for funds to arrive

### Problem: Transaction takes too long

**Solution:**
1. Sepolia network can be slow sometimes
2. Check on Etherscan: https://sepolia.etherscan.io
3. If "Pending" for >5 minutes, it may have failed
4. Try transaction again with slightly higher gas

### Problem: "User rejected the request"

**Solution:**
1. MetaMask popup appeared but you clicked "Reject"
2. Try the action again
3. Click "Confirm" in MetaMask popup

---

## 📊 Cost Estimation

| Item | Cost |
|------|------|
| API Keys | FREE (Infura, Etherscan) |
| Sepolia ETH | FREE (from faucets) |
| Deployment | ~0.02 ETH (~$0 USD on testnet) |
| Transactions | ~0.001 ETH each (~$0 USD on testnet) |
| **Total** | **FREE** ✓ |

---

## 🔗 Useful Links

| Service | Link | Purpose |
|---------|------|---------|
| Infura | https://infura.io | RPC Provider |
| Etherscan Sepolia | https://sepolia.etherscan.io | Block Explorer |
| Sepolia Faucet | https://sepoliafaucet.com | Get test ETH |
| Alchemy Faucet | https://www.alchemy.com/faucets/ethereum-sepolia | Backup ETH faucet |
| MetaMask | https://metamask.io | Wallet |

---

## 🎓 What Happens Next?

After deployment on Sepolia:

1. ✅ Your contract is on **real blockchain** (testnet)
2. ✅ Transactions are **publicly visible** on Etherscan
3. ✅ You can **test all features** with real wallets
4. ✅ Share dApp URL with others to test together
5. ✅ Verify smart contract on Etherscan (optional)

---

## 🚨 Important Reminders

⚠️ **DO NOT:**
- Share your private key
- Commit `.env` to GitHub
- Use mainnet private key for testnet
- Store private key in code

✅ **DO:**
- Keep `.env` in `.gitignore`
- Use only testnet funds
- Test thoroughly before mainnet
- Keep backups of important addresses

---

## ✨ You're All Set!

Once you see your dApp running on Sepolia:

1. 🎉 Celebrate! You've deployed a blockchain dApp!
2. 📸 Take a screenshot for your portfolio
3. 🔗 Share the dApp URL with team members
4. 🧪 Test all features thoroughly
5. 📝 Document your learnings

---

**Happy deploying!** 🚀

*Questions? Check SEPOLIA_GUIDE.md for more details or refer to smart contract documentation.*
