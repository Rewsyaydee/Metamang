# Metamang.html Integration Guide

## ✅ What's Now Integrated

Your `metamang.html` interface is now fully integrated with:
- ✅ MetaMask wallet connection
- ✅ Hardhat local blockchain (localhost:8545)
- ✅ ethers.js v6 library
- ✅ Smart contract role granting
- ✅ Real-time network status
- ✅ Transaction history tracking

## 🚀 How to Use

### Step 1: Start the Hardhat Local Node

```bash
# Terminal 1: Navigate to project root
cd "d:\Downloads\Metamang VOL 2"

# Start the local blockchain
npm run node:local
```

You should see:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/
```

### Step 2: Deploy the Smart Contract

```bash
# Terminal 2: In the same project directory
npm run deploy:local
```

**IMPORTANT:** Copy the contract address from the deployment output. It will look like:
```
Contract deployed to: 0x5FbDB2315678afccb333f8a9c45b65d30061ddb7
```

### Step 3: Update Contract Address in HTML

Open `metamang.html` and find this line (around line 345):
```javascript
const CONTRACT_ADDRESS = '0x5FbDB2315678afccb333f8a9c45b65d30061ddb7';
```

**Replace it with your deployed contract address!**

### Step 4: Open the Interface

Simply open `metamang.html` in your browser:
```
file://d:/Downloads/Metamang VOL 2/frontend/metamang.html
```

Or use Live Server:
```bash
# Terminal 3: In frontend folder
cd "d:\Downloads\Metamang VOL 2\frontend"
npx http-server . -p 8080
```

Then visit: `http://localhost:8080/metamang.html`

### Step 5: Connect MetaMask

1. Click **"Connect MetaMask"** button
2. Select the first account (the deployer - this is the admin)
3. Click **"Connect"**

You should see:
- Wallet status changes to "Connected" ✅
- Account address displayed
- Block number updates
- Network shows "Hardhat Local"

### Step 6: Grant Roles

1. Enter a wallet address (0x...)
2. Select a role:
   - **FARMER** - Create batches (PRODUCER)
   - **SLAUGHTERHOUSE** - Process verification (DISTRIBUTOR)
   - **HALAL AUTHORITY** - Certification (AUTHORITY)
   - **CONSUMER** - Track products (RETAILER)
3. Click **"GRANT PERMISSIONED ACCESS"**
4. Confirm in MetaMask
5. Transaction appears in "Recent Ledger Events"

## 🔧 Configuration

### Smart Contract Address
File: `metamang.html` (line ~345)
```javascript
const CONTRACT_ADDRESS = '0x5FbDB2315678afccb333f8a9c45b65d30061ddb7';
```

### Network Configuration
```javascript
const NETWORK_CONFIG = {
    localhost: {
        chainId: '0x7a69',
        chainIdDecimal: 31337,
        name: 'Hardhat Local',
        rpcUrl: 'http://localhost:8545'
    }
};
```

### Role Mappings
The HTML maps roles to your smart contract:
```javascript
ROLE_HASHES = {
    PRODUCER: keccak256("PRODUCER"),
    AUTHORITY: keccak256("AUTHORITY"),
    DISTRIBUTOR: keccak256("DISTRIBUTOR"),
    RETAILER: keccak256("RETAILER")
}
```

## 📋 Features

### ✅ Implemented
- [x] MetaMask wallet connection/disconnection
- [x] Hardhat local network support
- [x] Real-time network information
- [x] Account balance and address display
- [x] Role granting with MetaMask gas payment
- [x] Address validation (0x... format)
- [x] Transaction history tracking
- [x] Success/error status messages
- [x] Responsive design with Tailwind CSS
- [x] Crystal glass UI theme

### 📊 Network Info Section
Displays:
- Connection Status
- Current Network (Hardhat Local / Sepolia)
- Chain ID
- Block Number
- Current Account Address

### 🔐 Role Granting Panel
1. **Wallet Address Input** - 0x... format
2. **Role Selector** - FARMER, SLAUGHTERHOUSE, HALAL AUTHORITY, CONSUMER
3. **Grant Button** - Initiates transaction
4. **Status Display** - Shows transaction progress

### 📝 Transaction History
- Shows last 5 transactions
- Display timestamp
- Color-coded (✅ green for success, ❌ red for error)
- Persists in browser storage

## 🐛 Troubleshooting

### "Contract not found" or "Invalid address"
**Solution:** Make sure you copied the correct contract address from deployment:
```bash
npm run deploy:local
# Copy the "Contract deployed to: 0x..." address
# Paste it in metamang.html line 345
```

### "Network mismatch" or connection errors
**Solution:** 
1. Check Hardhat node is running: `npm run node:local`
2. MetaMask should auto-connect, but if not:
   - Go to MetaMask → Settings → Networks
   - Add/Update "Localhost 8545"
   - RPC URL: `http://localhost:8545`
   - Chain ID: `31337`

### MetaMask not showing "Connect" button
**Solution:**
1. Make sure you're using a Chromium browser (Chrome, Edge, Brave)
2. Have MetaMask extension installed
3. Refresh the page after MetaMask installation

### Transaction fails with "Access denied"
**Solution:** Only the contract deployer can grant roles. Make sure you're using the deployer account (first account) in MetaMask.

## 💡 Tips

### To Test with Multiple Accounts

1. In MetaMask, create new test accounts
2. Copy their addresses
3. Switch back to deployer account
4. Grant roles to those addresses
5. Switch to new account to see granted role

### Local Testing Workflow

```bash
# Terminal 1
npm run node:local

# Terminal 2  
npm run deploy:local
# Copy contract address

# Terminal 3 (update metamang.html)
# Paste contract address

# Terminal 4
cd frontend
npx http-server . -p 8080

# Browser
# 1. Open http://localhost:8080/metamang.html
# 2. Click "Connect MetaMask"
# 3. Test role granting
```

### Reset Everything

```bash
# Stop node (Ctrl+C in Terminal 1)
# Kill hardhat processes
taskkill /F /IM node.exe

# Clear MetaMask
# Settings → Advanced → Clear Activity and Nonce Data

# Restart
npm run node:local
npm run deploy:local
```

## 🔗 Integration Points

### ethers.js 6 Features Used:
- `BrowserProvider` - Connect to MetaMask
- `Contract` - Interact with smart contract
- `keccak256` - Hash role names
- `wait()` - Await transaction confirmation

### Smart Contract Functions Called:
```javascript
contract.grantRole(roleHash, address)  // Grant role
contract.admin()                         // Check if admin
```

### Event Listeners:
```javascript
window.ethereum.on('accountsChanged', ...)  // Account switch
window.ethereum.on('chainChanged', ...)      // Network change
```

## 📚 Files Modified/Created

1. **metamang.html** - Your interface with full Web3 integration
2. **This guide** - Setup and integration instructions

No changes needed to other project files!

## 🎯 What's Next

After testing locally:
1. Deploy to Sepolia testnet: `npm run deploy`
2. Update CONTRACT_ADDRESS in metamang.html
3. Test with Sepolia MetaMask network
4. Share the interface URL for team testing

## ✅ Verification Checklist

- [ ] Hardhat node running on port 8545
- [ ] Contract deployed with correct address
- [ ] CONTRACT_ADDRESS updated in metamang.html
- [ ] metamang.html opened in browser
- [ ] MetaMask installed and accessible
- [ ] "Connect MetaMask" button visible
- [ ] Wallet connects successfully
- [ ] Network shows "Hardhat Local"
- [ ] Block number updates
- [ ] Can enter address and select role
- [ ] "GRANT PERMISSIONED ACCESS" button enables
- [ ] Transaction completes in MetaMask
- [ ] Success message appears
- [ ] Transaction appears in history

---

**Questions?** Check the main [README.md](../README.md) or [DEPLOYMENT.md](../docs/DEPLOYMENT.md)

**Last Updated:** January 14, 2026
