# ⚡ Quick Sepolia Deployment Checklist

Use this checklist to track your progress through Sepolia deployment.

---

## 🔑 Phase 1: Get Credentials (Do This First)

- [ ] Create Infura account at https://infura.io
- [ ] Create Infura project for Sepolia
- [ ] Copy Infura Project ID
- [ ] Create Etherscan account at https://etherscan.io
- [ ] Create Etherscan API key
- [ ] Get MetaMask private key from Account Details
- [ ] Get Sepolia ETH from faucet (https://sepoliafaucet.com)
- [ ] Verify MetaMask shows 0.5+ ETH on Sepolia network

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 📝 Phase 2: Setup Environment

- [ ] Create `.env` file in project root
- [ ] Add `PRIVATE_KEY=0x...` to .env
- [ ] Add `SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/...` to .env
- [ ] Add `ETHERSCAN_API_KEY=...` to .env
- [ ] Verify `.env` is in `.gitignore`
- [ ] Run `npm install` in project root
- [ ] Run `npm install` in `frontend/` folder

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 🚀 Phase 3: Deploy Contract

- [ ] Run `npx hardhat compile`
- [ ] Verify: "Compiled 1 Solidity file successfully"
- [ ] Run `npx hardhat run scripts/deploy.js --network sepolia`
- [ ] Copy contract address from output
- [ ] Wait 1-2 minutes for confirmation on Etherscan

**Contract Address:** `0x_______________________`

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## ⚙️ Phase 4: Configure Frontend

- [ ] Open `frontend/src/contracts/config.js`
- [ ] Replace `CONTRACT_ADDRESS` with deployed address
- [ ] Verify Sepolia network config is present
- [ ] Save the file

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 🔐 Phase 5: Grant Roles

- [ ] Open `scripts/sepolia-grant-roles.js` (create if not exists)
- [ ] Replace `CONTRACT_ADDRESS` with your deployed address
- [ ] Replace `YOUR_ADDRESS` with your MetaMask wallet
- [ ] Run `npx hardhat run scripts/sepolia-grant-roles.js --network sepolia`
- [ ] Verify all 5 roles are granted

**Roles to Verify:**
- [ ] FARMER
- [ ] SLAUGHTERHOUSE
- [ ] AUTHORITY
- [ ] DISTRIBUTOR
- [ ] RETAILER

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 🌐 Phase 6: Configure MetaMask

- [ ] Open MetaMask
- [ ] Click network dropdown
- [ ] Select "Sepolia Test Network"
- [ ] Verify balance shows 0.5+ ETH
- [ ] Verify chain shows Sepolia (not Mainnet)

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## ▶️ Phase 7: Start Frontend

- [ ] Open PowerShell in project root
- [ ] Run `cd frontend && npm start`
- [ ] Wait for: "Available on: http://127.0.0.1:3000"
- [ ] Open browser: http://localhost:3000
- [ ] Verify dApp loads without errors

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## ✅ Phase 8: Connect & Test

- [ ] Click "Connect Wallet" button
- [ ] MetaMask popup appears
- [ ] Click "Connect" to approve
- [ ] Verify wallet is connected
- [ ] Check MetaMask shows connected status
- [ ] Select role from dropdown
- [ ] Verify you have all 5 roles available

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 🧪 Phase 9: Run Test Transaction

**Create a Batch:**
- [ ] Switch to "Farmer" role
- [ ] Enter Batch ID: `BATCH-WAGYU-TEST-001`
- [ ] Enter Product Name: `Test Wagyu`
- [ ] Click "Create Batch"
- [ ] MetaMask popup appears
- [ ] Click "Confirm" in MetaMask
- [ ] Success message appears in dApp

**Verify on Etherscan:**
- [ ] Copy transaction hash from notification
- [ ] Go to https://sepolia.etherscan.io
- [ ] Search for transaction hash
- [ ] Verify status is "Success"
- [ ] Check transaction details

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 📊 Phase 10: Test Full Flow (Optional)

Test each role in sequence:

**Farmer:**
- [ ] Create batch: `BATCH-WAGYU-2026-001`
- [ ] Verify batch appears in dashboard

**Slaughterhouse:**
- [ ] Confirm slaughter for the batch
- [ ] Verify status updates

**Authority:**
- [ ] Set Halal certificate
- [ ] Verify certificate hash appears

**Distributor:**
- [ ] Transfer batch to your retailer address
- [ ] Update status to "At Retailer" (3)

**Retailer:**
- [ ] Search for batch
- [ ] Verify you see "IN YOUR INVENTORY" badge
- [ ] Verify QR code appears in dashboard
- [ ] Test QR code URL works

**Consumer:**
- [ ] Use QR code URL or manual search
- [ ] Verify full product journey displays
- [ ] Check blockchain verification notice

**Status:** [ ] TODO  [ ] IN PROGRESS  [ ] DONE ✓

---

## 🎉 Final Verification

- [ ] dApp runs at http://localhost:3000
- [ ] Wallet connects successfully
- [ ] Contract interactions work on Sepolia
- [ ] Transactions visible on Etherscan
- [ ] All roles grant correctly
- [ ] QR codes generate and work
- [ ] No console errors (F12 → Console)

**Status:** [ ] TESTING  [ ] READY FOR USE ✓

---

## 📚 Quick Reference

### Commands You'll Need:

```bash
# Compile contract
npx hardhat compile

# Deploy to Sepolia
npx hardhat run scripts/deploy.js --network sepolia

# Grant roles
npx hardhat run scripts/sepolia-grant-roles.js --network sepolia

# Start frontend
cd frontend && npm start

# Verify Etherscan
https://sepolia.etherscan.io
```

### Network Details:

```
Network: Sepolia Test Network
Chain ID: 11155111
RPC: https://rpc.sepolia.org
Explorer: https://sepolia.etherscan.io
Currency: Sepolia ETH
```

### Wallet Info:

```
Network: Sepolia Test Network
Balance: 0.5+ ETH
Status: Connected
Account: 0x... (your address)
```

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| "Contract not initialized" | Update CONTRACT_ADDRESS in config.js |
| "Wrong Network" in MetaMask | Switch to Sepolia in network dropdown |
| "Insufficient balance for gas" | Get more ETH from faucet |
| Transaction pending forever | Check Etherscan, may have failed |
| "User rejected the request" | Click "Confirm" in MetaMask popup |
| dApp loads blank | Check browser console for errors (F12) |
| Private key error | Verify PRIVATE_KEY format in .env starts with 0x |

---

## 📞 Need Help?

1. Check console errors: Press F12 → Console tab
2. Check .env file: Verify all 3 keys are present
3. Check Etherscan: https://sepolia.etherscan.io
4. Check MetaMask: Verify network and balance
5. Check deployment address: Verify correct address in config.js

---

**Last Updated:** January 16, 2026

**Estimated Time:** 45-60 minutes total

**Difficulty:** Beginner-Friendly ✓

---

*You've got this! 🚀*
