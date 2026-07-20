# ⚡ SEPOLIA DEPLOYMENT - QUICK REFERENCE CARD

Print this page or bookmark it! Everything you need in one place.

---

## 🎯 THE 9 ESSENTIAL STEPS

```
STEP 1: Get 3 API Keys & Funds (10 min)
├─ Infura: https://infura.io → Create Project → Copy Project ID
├─ Etherscan: https://etherscan.io → Create API Key
└─ Faucet: https://sepoliafaucet.com → Paste address → Get 0.5 ETH

STEP 2: Create .env File (2 min)
├─ PRIVATE_KEY=0x... (from MetaMask Account Details)
├─ SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/PROJECT_ID
└─ ETHERSCAN_API_KEY=YOUR_KEY

STEP 3: Install & Compile (5 min)
├─ npm install
├─ cd frontend && npm install && cd ..
└─ npx hardhat compile

STEP 4: Deploy Contract (3 min)
├─ npx hardhat run scripts/deploy.js --network sepolia
└─ SAVE THE CONTRACT ADDRESS! (0x...)

STEP 5: Update config.js (1 min)
├─ Open: frontend/src/contracts/config.js
└─ Set: CONTRACT_ADDRESS = '0x...' (from Step 4)

STEP 6: Grant Roles (2 min)
├─ npx hardhat run scripts/sepolia-grant-roles.js --network sepolia
└─ All 5 roles granted to your wallet

STEP 7: Start Frontend (1 min)
├─ cd frontend && npm start
└─ Opens: http://localhost:3000

STEP 8: Connect Wallet (1 min)
├─ Click "Connect Wallet" button
├─ Approve in MetaMask popup
└─ Verify: "Sepolia Test Network" selected

STEP 9: Test & Verify (5 min)
├─ Create a batch
├─ Verify on Etherscan
└─ Check QR code works

TOTAL TIME: ~30-45 minutes
TOTAL COST: $0 (FREE) ✓
```

---

## 📋 YOUR CHECKLIST

### Before Starting:
- [ ] Node.js installed? (`node -v`)
- [ ] MetaMask installed? (Browser extension)
- [ ] 15 minutes of free time? (Minimum)

### API Keys & Funds:
- [ ] Infura Project ID: `________________________`
- [ ] Etherscan API Key: `________________________`
- [ ] MetaMask has 0.5+ Sepolia ETH? (Check MetaMask)
- [ ] Private Key copied? (Account Details → Export)

### Files Created/Modified:
- [ ] `.env` file created (root directory)
- [ ] `frontend/src/contracts/config.js` updated
- [ ] `CONTRACT_ADDRESS` set to deployed address

### Deployment:
- [ ] `npm install` completed
- [ ] `npm install` in frontend/ completed
- [ ] `npx hardhat compile` successful
- [ ] `npx hardhat run scripts/deploy.js --network sepolia` successful
- [ ] Contract address saved: `________________________`
- [ ] `npx hardhat run scripts/sepolia-grant-roles.js --network sepolia` successful

### Frontend:
- [ ] `npm start` in frontend/ running
- [ ] Browser shows: http://localhost:3000
- [ ] No error messages in console (F12)
- [ ] "Connect Wallet" button visible

### Verification:
- [ ] MetaMask connects successfully
- [ ] Shows "Sepolia Test Network"
- [ ] Balance shows as Sepolia ETH
- [ ] All 5 roles available in dropdown
- [ ] Can create batch without errors
- [ ] Transaction visible on Etherscan

---

## 🔑 IMPORTANT CREDENTIALS (Save These!)

```
⚠️  KEEP IN SECURE LOCATION - NOT IN CODE

Infura Project ID:
   https://sepolia.infura.io/v3/[PROJECT_ID]
   _______________________________________________

Etherscan API Key:
   _______________________________________________

MetaMask Private Key:
   (Stored in .env, NEVER share!)

Contract Address (After Deployment):
   0x_______________________________________________

Your Wallet Address:
   0x_______________________________________________

RPC Endpoint:
   https://sepolia.infura.io/v3/[PROJECT_ID]

Explorer:
   https://sepolia.etherscan.io
```

---

## 💻 COPY-PASTE COMMANDS

### Fresh Start:
```bash
npm install
cd frontend
npm install
cd ..
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
# ⬆️ SAVE THE CONTRACT ADDRESS!
# Then update frontend/src/contracts/config.js
npx hardhat run scripts/sepolia-grant-roles.js --network sepolia
cd frontend
npm start
```

### Just Restart Frontend:
```bash
cd frontend
npm start
# Open: http://localhost:3000
```

### Check Compilation:
```bash
npx hardhat compile
```

### Grant Roles Again:
```bash
npx hardhat run scripts/sepolia-grant-roles.js --network sepolia
```

---

## 🔗 QUICK LINKS (Bookmark These!)

| Use | Link |
|-----|------|
| Deploy dApp | http://localhost:3000 |
| View Transactions | https://sepolia.etherscan.io |
| Get More ETH | https://sepoliafaucet.com |
| RPC Status | https://status.infura.io |
| MetaMask Help | https://support.metamask.io |
| Etherscan Help | https://etherscan.io/apis |

---

## ⚠️ SECURITY CHECKLIST

### DO:
- ✅ Keep `.env` in `.gitignore`
- ✅ Use only testnet private key
- ✅ Treat private key like password
- ✅ Save contract address separately
- ✅ Never commit `.env` to git
- ✅ Check Etherscan before sharing links

### DON'T:
- ❌ Share private key
- ❌ Commit `.env` to GitHub
- ❌ Use mainnet key for testing
- ❌ Send real money to testnet
- ❌ Deploy without testing
- ❌ Hardcode contract address

---

## 🐛 QUICK TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Contract not found | Check CONTRACT_ADDRESS in config.js |
| Wrong network in MetaMask | Click dropdown → Select Sepolia |
| No ETH balance | Get from: https://sepoliafaucet.com |
| Private key error | Check .env format: `PRIVATE_KEY=0x...` |
| Transaction pending forever | Check Etherscan status |
| Frontend won't load | Refresh: Ctrl+F5 → Clear cache |
| MetaMask won't connect | Check Sepolia network selected |
| No errors visible | Press F12 → Console tab |

---

## 📊 QUICK REFERENCE

```
BLOCKCHAIN DETAILS:
Network:        Sepolia Test Network
Chain ID:       11155111
RPC:            https://rpc.sepolia.org
Etherscan:      https://sepolia.etherscan.io
Currency:       Sepolia ETH (worthless, FREE)

YOUR SETUP:
Frontend:       http://localhost:3000
Wallet:         MetaMask
Provider:       Infura
Chain:          Sepolia (11155111)

.env TEMPLATE:
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_KEY

DEPLOYMENT:
Contract Deploy Gas: ~0.02 ETH (FREE on testnet)
Per Transaction Gas:  ~0.001 ETH (FREE on testnet)
Total Cost:           $0 USD ✓

ROLES (All 5):
- FARMER
- SLAUGHTERHOUSE
- AUTHORITY
- DISTRIBUTOR
- RETAILER
```

---

## ✅ FINAL VERIFICATION

Before you say you're done, confirm:

```
Frontend Running:        http://localhost:3000 shows dApp?     ☐
MetaMask Connected:      Wallet shows as connected?           ☐
Network Correct:         Sepolia Test Network selected?       ☐
Balance OK:              0.5+ ETH shown?                      ☐
Roles Available:         All 5 roles in dropdown?             ☐
Contract Works:          Can create batch?                    ☐
Transaction Visible:     Shows on Etherscan?                  ☐
QR Code Works:           Generates without error?             ☐
Console Clean:           No red errors (F12)?                 ☐
Supply Chain Works:      Full flow testable?                  ☐

If all ☐ checked → ✅ YOU'RE LIVE ON SEPOLIA!
```

---

## 🚀 NEXT STEPS

After successful Sepolia deployment:

1. **Tell others**: Share your dApp URL (http://localhost:3000 only works locally)
   - To share with remote team, you need to deploy to hosting
   - OR use tunneling service like ngrok

2. **Test thoroughly**: Try all 5 roles and supply chain flow

3. **Plan mainnet**: When ready for production
   - Use same code, just change network in hardhat.config.js
   - Will cost real money ⚠️
   - See DEPLOYMENT.md for mainnet guide

4. **Get feedback**: Have users test and report issues

5. **Document**: Write down what you learned

---

## 🆘 STILL STUCK?

Check these in order:

1. ✓ Is .env file created with 3 keys?
2. ✓ Is CONTRACT_ADDRESS updated in config.js?
3. ✓ Does `npm install` finish without errors?
4. ✓ Does `npx hardhat compile` say "success"?
5. ✓ Is Sepolia ETH in your MetaMask?
6. ✓ Is MetaMask on Sepolia network?
7. ✓ Did you copy the deploy address correctly?
8. ✓ Did you run the grant-roles script?
9. ✓ Does `npm start` in frontend/ run?
10. ✓ Does browser console (F12) show errors?

If still stuck → Check detailed guides:
- [SEPOLIA_STEP_BY_STEP.md](SEPOLIA_STEP_BY_STEP.md)
- [SEPOLIA_VISUAL_GUIDE.md](SEPOLIA_VISUAL_GUIDE.md)

---

## 💡 PRO TIPS

1. **Save your contract address!**
   - Write it down / screenshot
   - Will need it later

2. **Check Etherscan often**
   - Verify transactions worked
   - Check gas costs
   - Monitor contract activity

3. **Test roles one by one**
   - Don't do full flow until working
   - Test each role separately
   - Then test complete flow

4. **Keep console open (F12)**
   - Shows errors immediately
   - Helps debug issues
   - Check before asking for help

5. **Restart when confused**
   - Kill frontend: Ctrl+C
   - Refresh browser: Ctrl+F5
   - Restart: `npm start`
   - 90% of issues fixed!

---

## 📞 SUPPORT RESOURCES

- Smart Contract Questions: See ARCHITECTURE.md
- Testing Issues: See TESTING_GUIDE.md
- Feature Questions: See FEATURES.md
- QR Code Problems: See QR_CODE_TESTING.md
- General Help: See SEPOLIA_GUIDE.md

---

**You've got this! Good luck! 🚀**

*Time to deployment: 30-45 minutes*
*Complexity: Beginner-Friendly ✓*
*Cost: FREE ✓*

---

**📌 BOOKMARK THIS PAGE**
(You'll want to reference it during deployment)

*Last Updated: January 16, 2026*
