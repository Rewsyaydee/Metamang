# Admin Dashboard Feature

## Overview
The Admin Dashboard allows the contract owner (deployer) to grant roles to users in the Halal Wagyu Supply Chain system.

## Features

### 1. **Automatic Admin Detection**
- When a user connects with MetaMask, the system automatically checks if they are the contract admin
- Admin users see an additional "👑 Admin" button on the role selection screen

### 2. **Grant Roles**
Admin can grant the following roles to any Ethereum address:
- 🏭 **Producer** - Create and manage batches
- ✅ **Halal Authority** - Issue halal certificates  
- 🚚 **Distributor** - Manage distribution
- 🏪 **Retailer** - Sell to consumers

**Process:**
1. Enter the Ethereum address (0x...)
2. Select the role from dropdown
3. Click "Grant Role (Requires Gas)"
4. Confirm transaction in MetaMask
5. Pay gas fees to complete the transaction

### 3. **Check Address Roles**
Admin can verify which roles have been granted to any address:
- Enter an Ethereum address
- Click "Check Roles"
- View a visual display showing all roles (granted/not granted)

### 4. **User Interface**
- Consistent theme matching all other dashboards
- Form validation for Ethereum addresses
- Visual role status indicators (green for granted, red for not granted)
- Warning message about admin privileges and gas costs
- Role permission descriptions

## Usage

### For Admin (Contract Owner):

1. **Connect Wallet**
   ```
   Click "Connect MetaMask" button
   ```

2. **Select Admin Role**
   ```
   After connection, click the "👑 Admin" button
   ```

3. **Grant a Role**
   ```
   1. Enter recipient's address: 0x1234...
   2. Select role: Producer
   3. Click "Grant Role (Requires Gas)"
   4. Confirm in MetaMask
   ```

4. **Verify Roles**
   ```
   1. Enter address to check
   2. Click "Check Roles"
   3. View granted roles
   ```

## Technical Implementation

### Files Created/Modified:

1. **`frontend/src/components/AdminDashboard.js`** (NEW)
   - Admin interface component
   - Role granting form
   - Role checking functionality
   - Consistent styling with other dashboards

2. **`frontend/src/App.js`** (MODIFIED)
   - Added AdminDashboard import
   - Added `isAdmin` state
   - Admin detection in `checkUserRoles()`
   - Admin button in role selector
   - Admin dashboard rendering

3. **`frontend/src/services/web3Service.js`** (MODIFIED)
   - Added `grantRole(address, roleHash)` function
   - Added `isOwner(address)` function

### Smart Contract Integration:

Uses existing contract functions:
```solidity
function grantRole(bytes32 role, address account) public
function admin() public view returns (address)
```

### Role Hash Constants:
```javascript
ROLES.PRODUCER = keccak256("PRODUCER")
ROLES.AUTHORITY = keccak256("AUTHORITY")
ROLES.DISTRIBUTOR = keccak256("DISTRIBUTOR")
ROLES.RETAILER = keccak256("RETAILER")
```

## Security Considerations

1. **Admin Verification**
   - Only the contract deployer/admin can access the Admin Dashboard
   - Non-admin users won't see the admin button

2. **Transaction Security**
   - All role grants require MetaMask confirmation
   - Gas fees must be paid for each transaction
   - Transactions are recorded on blockchain

3. **Address Validation**
   - Frontend validates Ethereum address format
   - Must be 42 characters starting with "0x"
   - Regex: `/^0x[a-fA-F0-9]{40}$/`

## Example Workflow

```
Admin Flow:
1. Deploy contract → Becomes admin automatically
2. Connect MetaMask → System detects admin status
3. Click "👑 Admin" → Opens Admin Dashboard
4. Grant Producer role to Address A
5. Grant Authority role to Address B
6. Grant Distributor role to Address C
7. Grant Retailer role to Address D

User Flow:
1. Connect MetaMask
2. System checks roles
3. See available role buttons based on granted permissions
4. Access appropriate dashboard
```

## Gas Costs

Each role grant transaction requires gas:
- **Estimated Gas**: ~50,000-70,000 gas units
- **Cost**: Varies by network and gas price
- **Example on Sepolia**: Free testnet ETH required
- **MetaMask**: Shows exact cost before confirmation

## Testing

### On Local Hardhat Network:
```bash
# Terminal 1: Start local node
npm run node:local

# Terminal 2: Deploy contract
npm run deploy:local

# The deployer address becomes admin
# Use that address to test admin features
```

### On Sepolia Testnet:
```bash
# Deploy to Sepolia
npm run deploy

# Deployer address is admin
# Get test ETH from Sepolia faucet
# Grant roles to test addresses
```

## UI Screenshots

### Role Selection (Admin View)
```
┌─────────────────────────────────────┐
│  Select Your Role                   │
│                                     │
│  ┌──────────┐  ┌──────────┐       │
│  │ 👑 Admin │  │ 🏭 Producer│      │
│  │ Manage   │  │ No Access │       │
│  │ Roles    │  │           │       │
│  └──────────┘  └──────────┘       │
│  ... (other roles)                 │
└─────────────────────────────────────┘
```

### Admin Dashboard
```
┌─────────────────────────────────────┐
│  👑 Admin Dashboard                 │
│  Manage roles and permissions       │
│                                     │
│  Grant Role to Address              │
│  ┌─────────────────────────────┐   │
│  │ Ethereum Address: 0x...     │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ Select Role: [Producer ▼]   │   │
│  └─────────────────────────────┘   │
│  [Grant Role (Requires Gas)]       │
│                                     │
│  Check Address Roles                │
│  [Check button]                     │
└─────────────────────────────────────┘
```

## Future Enhancements

Potential additions:
- Revoke role functionality
- Batch role granting (multiple addresses at once)
- Role transfer history/logs
- Email notifications when roles are granted
- Multi-signature admin control
- Time-limited roles with expiration

---

**Version**: 1.0  
**Last Updated**: January 14, 2026  
**Author**: Metamang Group
