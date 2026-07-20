# 🚀 SEPOLIA DEPLOYMENT - VISUAL QUICK START

```
╔════════════════════════════════════════════════════════════════════════╗
║                  SEPOLIA DEPLOYMENT VISUAL GUIDE                       ║
║                    (Print this & follow along!)                        ║
╚════════════════════════════════════════════════════════════════════════╝

┌─ PHASE 1: GET CREDENTIALS (10 min) ────────────────────────────────┐
│                                                                      │
│  Step 1: Infura                                                     │
│  ┌────────────────────────────────────────────────────┐            │
│  │ 1. Go: https://infura.io                           │            │
│  │ 2. Create account & verify email                   │            │
│  │ 3. Create Project → Select Sepolia                 │            │
│  │ 4. Copy Project ID                                 │            │
│  │ Result: abc123def456ghi789jkl012                   │            │
│  └────────────────────────────────────────────────────┘            │
│                            │                                         │
│                            ▼                                         │
│  Step 2: Etherscan                                                  │
│  ┌────────────────────────────────────────────────────┐            │
│  │ 1. Go: https://etherscan.io/apis                   │            │
│  │ 2. Create account & verify email                   │            │
│  │ 3. Create API Key                                  │            │
│  │ Result: ABC123DEF456GHI789JKL012MNO                │            │
│  └────────────────────────────────────────────────────┘            │
│                            │                                         │
│                            ▼                                         │
│  Step 3: Get Testnet ETH                                            │
│  ┌────────────────────────────────────────────────────┐            │
│  │ 1. MetaMask → Account icon → Copy address          │            │
│  │ 2. Go: https://sepoliafaucet.com                   │            │
│  │ 3. Paste address → Request 0.5 ETH                 │            │
│  │ 4. Wait 1-2 minutes → Check MetaMask               │            │
│  │ Result: 0.5 Sepolia ETH in wallet ✓                │            │
│  └────────────────────────────────────────────────────┘            │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 2: SETUP .env FILE (2 min) ─────────────────────────────────┐
│                                                                      │
│  📁 Project Root Directory                                           │
│  ├─ Create: .env                                                    │
│  │                                                                  │
│  │  PRIVATE_KEY=0x[FROM METAMASK ACCOUNT DETAILS]                 │
│  │  SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/[INFURA_KEY]    │
│  │  ETHERSCAN_API_KEY=[YOUR ETHERSCAN KEY]                         │
│  │                                                                  │
│  └─ Save & Close                                                    │
│                                                                      │
│  ✅ Make sure .env is in .gitignore!                               │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 3: INSTALL DEPENDENCIES (5 min) ────────────────────────────┐
│                                                                      │
│  Open PowerShell in project root:                                    │
│                                                                      │
│  $ npm install                                                       │
│    ├─ Installing... ⏳                                              │
│    └─ Done! ✓                                                       │
│                                                                      │
│  $ cd frontend && npm install                                        │
│    ├─ Installing... ⏳                                              │
│    └─ Done! ✓                                                       │
│                                                                      │
│  $ cd ..                                                             │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 4: COMPILE CONTRACT (1 min) ────────────────────────────────┐
│                                                                      │
│  $ npx hardhat compile                                               │
│                                                                      │
│  Expected Output:                                                    │
│  ┌────────────────────────────────────────────────────┐            │
│  │ Compiled 1 Solidity file successfully              │            │
│  │ ✓ HalalWagyuChain.sol                              │            │
│  └────────────────────────────────────────────────────┘            │
│                                                                      │
│  ✅ If successful, continue!                                       │
│  ❌ If error, check .env file & RPC URL                            │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 5: DEPLOY CONTRACT (3 min) ─────────────────────────────────┐
│                                                                      │
│  $ npx hardhat run scripts/deploy.js --network sepolia              │
│                                                                      │
│  Expected Output:                                                    │
│  ┌────────────────────────────────────────────────────┐            │
│  │ Deploying contracts...                             │            │
│  │ Contract deployed to: 0x1234567890abcdef...        │            │
│  │ ✓ Ready to verify                                  │            │
│  └────────────────────────────────────────────────────┘            │
│                                                                      │
│  📌 SAVE THIS ADDRESS! You'll need it next step                    │
│                                                                      │
│  Contract Address: ___________________________________               │
│                                                                      │
│  To verify: https://sepolia.etherscan.io/address/0x...             │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 6: UPDATE FRONTEND CONFIG (1 min) ──────────────────────────┐
│                                                                      │
│  📁 frontend/src/contracts/config.js                                │
│                                                                      │
│  BEFORE:                          AFTER:                             │
│  ───────────────────────────────────────────────────────            │
│  export const                     export const                       │
│  CONTRACT_ADDRESS = '';           CONTRACT_ADDRESS =                │
│                                   '0x1234567890...';                │
│                                   ^ Use your address                 │
│                                                                      │
│  Save & Close ✓                                                      │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 7: GRANT ROLES (2 min) ─────────────────────────────────────┐
│                                                                      │
│  $ npx hardhat run scripts/sepolia-grant-roles.js --network sepolia │
│                                                                      │
│  Expected Output:                                                    │
│  ┌────────────────────────────────────────────────────┐            │
│  │ Granting roles to: 0x...                           │            │
│  │ Granting FARMER...                                 │            │
│  │ ✓ FARMER granted                                   │            │
│  │ Granting SLAUGHTERHOUSE...                         │            │
│  │ ✓ SLAUGHTERHOUSE granted                           │            │
│  │ ... (etc for all 5 roles)                          │            │
│  │ All roles granted!                                 │            │
│  └────────────────────────────────────────────────────┘            │
│                                                                      │
│  ✅ All 5 roles now yours!                                         │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 8: START FRONTEND (1 min) ──────────────────────────────────┐
│                                                                      │
│  $ cd frontend                                                       │
│  $ npm start                                                         │
│                                                                      │
│  Expected Output:                                                    │
│  ┌────────────────────────────────────────────────────┐            │
│  │ Starting up http-server, serving ./public          │            │
│  │ Available on: http://127.0.0.1:3000                │            │
│  │ Press CTRL+C to stop                               │            │
│  └────────────────────────────────────────────────────┘            │
│                                                                      │
│  ✅ Open browser: http://localhost:3000                            │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 9: CONNECT WALLET (1 min) ──────────────────────────────────┐
│                                                                      │
│  In Browser: http://localhost:3000                                   │
│                                                                      │
│  1. See: [Connect Wallet] button                                     │
│  2. Click it                                                         │
│  3. MetaMask popup appears                                           │
│  4. Click [Connect] in MetaMask                                      │
│  5. Wait for confirmation                                            │
│                                                                      │
│  ✅ You should see:                                                │
│     • "Connected" status                                             │
│     • Your wallet address                                            │
│     • Network: "Sepolia Test Network"                                │
│     • Role selector available                                        │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

┌─ PHASE 10: TEST & VERIFY (5 min) ──────────────────────────────────┐
│                                                                      │
│  In dApp:                                                            │
│                                                                      │
│  1. Select Role: "Farmer"                                            │
│  2. Fill in batch details:                                           │
│     - Batch ID: BATCH-WAGYU-TEST-001                                 │
│     - Product Name: Test Wagyu                                       │
│  3. Click "Create Batch"                                             │
│  4. MetaMask pops up → Click "Confirm"                               │
│  5. Wait 15-30 seconds...                                            │
│                                                                      │
│  ✅ Success Message:                                                │
│     "Batch created successfully!"                                    │
│                                                                      │
│  🔍 Verify on Etherscan:                                            │
│     1. Copy transaction hash from notification                       │
│     2. Go: https://sepolia.etherscan.io                              │
│     3. Paste hash in search                                          │
│     4. See: Status = "Success" ✓                                     │
│                                                                      │
│  ✅ CONGRATULATIONS! You're live on Sepolia! 🎉                    │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════

WHAT'S NEXT?

1. Test all 5 roles:
   ┌─────────────────────────────────────────────┐
   │ Role        │ Action                          │
   ├─────────────────────────────────────────────┤
   │ FARMER      │ Create batches                  │
   │ SLAUGHTERH. │ Confirm slaughter               │
   │ AUTHORITY   │ Set halal certificate           │
   │ DISTRIBUTOR │ Transfer & update status        │
   │ RETAILER    │ Verify batch & check QR code    │
   └─────────────────────────────────────────────┘

2. Test complete supply chain flow

3. Verify all transactions on Etherscan

4. Check QR code functionality works

5. When satisfied:
   - Share contract address with team
   - Plan mainnet deployment
   - Document learnings

═══════════════════════════════════════════════════════════════════════════

🆘 TROUBLESHOOTING QUICK REFERENCE

Problem                  → Solution
──────────────────────────────────────────────────────────────────────────
Blank screen             → F12 → Console → Check errors
MetaMask won't connect   → Select Sepolia network in MetaMask
"Wrong network"          → MetaMask dropdown → Choose Sepolia
Transaction fails        → Check you have 0.5+ Sepolia ETH
Contract not found       → Verify CONTRACT_ADDRESS in config.js
Private key error        → Check .env starts with "PRIVATE_KEY=0x"
Frontend won't start     → Check port 3000 not in use
Need more ETH            → https://sepoliafaucet.com or Alchemy faucet

═══════════════════════════════════════════════════════════════════════════

📊 QUICK STATS

Network:           Sepolia Test Network
Chain ID:          11155111
RPC Endpoint:      https://rpc.sepolia.org
Block Explorer:    https://sepolia.etherscan.io
Frontend:          http://localhost:3000
Wallet:            MetaMask (browser extension)

Total Time:        30-45 minutes
Total Cost:        $0 USD ✓ (Completely FREE)
Difficulty:        Beginner-Friendly ✓

═══════════════════════════════════════════════════════════════════════════

✅ SUCCESS CHECKLIST

□ dApp runs at http://localhost:3000
□ MetaMask connects
□ Shows "Sepolia Test Network"
□ Balance: 0.5+ ETH
□ All 5 roles available
□ Can create batch
□ Transaction on Etherscan
□ No console errors (F12)
□ QR codes work
□ Supply chain testable

All checked? → 🎉 YOU'RE DONE! 🎉

═══════════════════════════════════════════════════════════════════════════

Last Updated: January 16, 2026
For detailed help: See docs/SEPOLIA_STEP_BY_STEP.md
```

---

**SAVE THIS PAGE** - You'll reference it during deployment! 📌
