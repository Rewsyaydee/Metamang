# Architecture Documentation

## System Architecture Overview

This document describes the complete architecture of the Halal Wagyu Supply Chain dApp, including backend smart contracts, frontend interfaces, and supporting services.

---

## 1. Three-Tier Architecture

### 1.1 Presentation Layer (Frontend)
**Technology:** React 18 + ethers.js v6

**Components:**
- User Interface Components
- Role-based Dashboards
- Web3 Integration Layer
- State Management

**Responsibilities:**
- User authentication (MetaMask)
- Transaction signing
- Data presentation
- User interaction handling
- QR code generation/scanning

### 1.2 Application Layer (Smart Contract)
**Technology:** Solidity 0.8.20

**Components:**
- Access Control Module
- Batch Management Module
- Certificate Management Module
- Transfer & Status Module

**Responsibilities:**
- Business logic execution
- Data validation
- Permission enforcement
- Event emission
- State management

### 1.3 Data Layer (Blockchain + IPFS)
**Technologies:** Ethereum Blockchain + IPFS

**Components:**
- Blockchain State Storage
- Transaction History
- Event Logs
- IPFS Document Storage

**Responsibilities:**
- Persistent data storage
- Transaction immutability
- Decentralized file storage
- Historical audit trail

---

## 2. Smart Contract Architecture

### 2.1 Contract Structure

```
HalalWagyuChain Contract
├── State Variables
│   ├── admin (address)
│   ├── roles (mapping)
│   └── batches (mapping)
├── Constants
│   ├── PRODUCER_ROLE
│   ├── AUTHORITY_ROLE
│   ├── DISTRIBUTOR_ROLE
│   └── RETAILER_ROLE
├── Structs
│   └── Batch
├── Enums
│   └── SupplyChainStatus
├── Modifiers
│   ├── onlyAdmin
│   ├── onlyRole
│   ├── onlyCurrentOwner
│   └── batchExists
├── Functions
│   ├── constructor()
│   ├── grantRole()
│   ├── createBatch()
│   ├── setHalalCertificate()
│   ├── updateStatus()
│   ├── transferBatch()
│   └── getBatch()
└── Events
    ├── BatchCreated
    ├── HalalCertified
    ├── StatusUpdated
    ├── BatchTransferred
    └── RoleGranted
```

### 2.2 Data Flow Diagram

```
┌──────────────┐
│   Frontend   │
└──────┬───────┘
       │ Transaction Request
       ▼
┌──────────────────┐
│  Web3 Provider   │ (MetaMask)
└──────┬───────────┘
       │ Signed Transaction
       ▼
┌──────────────────────────┐
│  Ethereum Network Node   │
└──────┬───────────────────┘
       │ Transaction Broadcast
       ▼
┌──────────────────────────┐
│    Mining Process        │
└──────┬───────────────────┘
       │ Block Inclusion
       ▼
┌──────────────────────────┐
│   Smart Contract         │
│   State Update           │
└──────┬───────────────────┘
       │ Event Emission
       ▼
┌──────────────────────────┐
│   Frontend Update        │
│   (Event Listener)       │
└──────────────────────────┘
```

---

## 3. Frontend Architecture

### 3.1 Component Hierarchy

```
App (Root)
├── Header
│   ├── Logo/Title
│   ├── Network Badge
│   └── Wallet Connection
├── RoleSelector
│   ├── Producer Button
│   ├── Authority Button
│   ├── Distributor Button
│   ├── Retailer Button
│   └── Consumer Button
└── Dashboard (Conditional)
    ├── ProducerDashboard
    │   ├── CreateBatchForm
    │   ├── TransferBatchForm
    │   ├── SearchBatchForm
    │   └── BatchInfoCard (with QR)
    ├── AuthorityDashboard
    │   ├── CertifyBatchForm
    │   ├── VerifyBatchForm
    │   └── BatchInfoCard
    ├── DistributorDashboard
    │   ├── UpdateStatusForm
    │   ├── TransferToRetailerForm
    │   ├── TrackShipmentForm
    │   └── BatchInfoCard (with Timeline)
    ├── RetailerDashboard
    │   ├── MarkAsSoldForm
    │   ├── VerifyInventoryForm
    │   └── BatchInfoCard (with Journey)
    └── ConsumerView
        ├── SearchForm
        ├── CertificationBadge
        ├── ProductDetails
        ├── SupplyChainTimeline
        └── QRCode
```

### 3.2 State Management

**Local Component State:**
- Form inputs
- Loading states
- Error messages
- Search results

**Global State (App level):**
- Wallet connection status
- Current account address
- Network ID
- Selected role
- User roles/permissions

**Blockchain State:**
- Batch information
- Role assignments
- Transaction history
- Event logs

### 3.3 Service Layer Architecture

```javascript
web3Service
├── Provider Management
│   ├── initProvider()
│   ├── connectWallet()
│   └── disconnectWallet()
├── Contract Interaction
│   ├── getContract()
│   ├── createBatch()
│   ├── setHalalCertificate()
│   ├── updateStatus()
│   ├── transferBatch()
│   └── getBatch()
├── Role Management
│   ├── hasRole()
│   ├── getRoles()
│   └── grantRole()
├── Event Management
│   ├── onBatchCreated()
│   ├── onHalalCertified()
│   ├── onStatusUpdated()
│   ├── onBatchTransferred()
│   └── removeAllListeners()
└── Utility Functions
    ├── formatAddress()
    └── formatTimestamp()
```

---

## 4. Security Architecture

### 4.1 Smart Contract Security

**Access Control:**
```
Role-Based Access Control (RBAC)
├── Admin
│   └── Can grant roles to addresses
├── Producer
│   ├── Can create batches
│   └── Can transfer owned batches
├── Authority
│   └── Can issue halal certificates
├── Distributor
│   ├── Can update batch status
│   └── Can transfer owned batches
└── Retailer
    ├── Can update batch status
    └── Can mark batches as sold
```

**Validation Layers:**
1. **Modifier Level** - Role and ownership checks
2. **Function Level** - Input validation
3. **State Level** - Existence and uniqueness checks

**Security Patterns:**
- Checks-Effects-Interactions pattern
- Pull over Push for payments (if implemented)
- Fail-safe mode (pausing if needed)
- Input validation and sanitization

### 4.2 Frontend Security

**Wallet Security:**
- Private keys never leave user's wallet
- Transaction signing in MetaMask
- No server-side key storage

**Data Validation:**
- Client-side input validation
- Address format verification
- Batch ID format validation
- Transaction confirmation

**Network Security:**
- HTTPS for all communications
- CORS policy enforcement
- Content Security Policy (CSP)

---

## 5. Data Models

### 5.1 Blockchain Data Model

**Batch Entity:**
```solidity
struct Batch {
    string batchId;           // Unique identifier
    string productName;       // Product description
    address producer;         // Original creator (immutable)
    address currentOwner;     // Current holder (mutable)
    SupplyChainStatus status; // Current stage (0-4)
    string halalCertHash;     // IPFS hash (immutable after set)
    uint256 createdAt;        // Timestamp (immutable)
    bool exists;              // Existence flag
}
```

**Status Flow:**
```
Produced (0) → Certified (1) → InTransit (2) → AtRetailer (3) → Sold (4)
```

### 5.2 Frontend Data Model

**User Session:**
```javascript
{
  account: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  chainId: 11155111,
  selectedRole: "producer",
  roles: {
    producer: true,
    authority: false,
    distributor: false,
    retailer: false
  }
}
```

**Batch Display:**
```javascript
{
  productName: "Premium Halal Wagyu Beef A5",
  producer: "0x742d...",
  currentOwner: "0x123d...",
  status: "Certified Halal",
  halalCertHash: "QmT5NvUtoM5nWFfrQdVrFtvGfKFmG7AHE8P34isapyhCxX",
  createdAt: 1705190400
}
```

---

## 6. Integration Points

### 6.1 MetaMask Integration

**Connection Flow:**
```
User clicks "Connect" 
    → Request eth_requestAccounts
    → MetaMask prompts user
    → User approves
    → Get accounts array
    → Initialize provider
    → Initialize signer
    → Initialize contract
    → Update UI state
```

**Transaction Flow:**
```
User submits form
    → Validate inputs
    → Call contract method
    → MetaMask prompts for signature
    → User signs transaction
    → Transaction sent to network
    → Wait for confirmation
    → Display success/error
    → Update UI with new data
```

### 6.2 IPFS Integration

**Certificate Upload Flow:**
```
Authority uploads document
    → Convert to buffer
    → Upload to IPFS
    → Receive IPFS hash (CID)
    → Store hash on blockchain
    → Hash becomes immutable reference
```

**Certificate Retrieval Flow:**
```
User views batch
    → Get halalCertHash from blockchain
    → Construct IPFS URL
    → Display link to certificate
    → User clicks to view on IPFS gateway
```

### 6.3 Blockchain Events

**Event Subscription:**
```javascript
contract.on("BatchCreated", (batchId, productName, producer) => {
  // Update UI
  // Show notification
  // Refresh data
});
```

---

## 7. Deployment Architecture

### 7.1 Development Environment

```
Developer Machine
├── Hardhat Local Node (localhost:8545)
├── Frontend Dev Server (localhost:3000)
└── MetaMask (connected to localhost)
```

### 7.2 Testnet Environment

```
Sepolia Testnet
├── Smart Contract (deployed address)
├── Frontend (local or hosted)
├── MetaMask (connected to Sepolia)
└── Etherscan (contract verification)
```

### 7.3 Production Environment (Future)

```
Ethereum Mainnet
├── Smart Contract (verified)
├── Frontend (CDN/IPFS hosted)
├── IPFS Node (Pinata/Infura)
├── Backend API (optional for indexing)
└── Monitoring & Analytics
```

---

## 8. Performance Considerations

### 8.1 Gas Optimization
- Minimal storage writes
- Batch operations where possible
- Efficient data structures (mappings)
- Event emission for off-chain data

### 8.2 Frontend Performance
- Code splitting
- Lazy loading components
- Memoization of expensive computations
- Efficient re-rendering

### 8.3 Scalability
- Off-chain data indexing (The Graph)
- Layer 2 solutions (future)
- IPFS for large data
- Event-based updates vs. polling

---

## 9. Error Handling

### 9.1 Smart Contract Errors
```solidity
require(condition, "Error message");
```

**Error Types:**
- "Caller is not admin"
- "Caller does not have required role"
- "Batch ID already exists"
- "Batch does not exist"
- "Certificate already issued"

### 9.2 Frontend Error Handling

**Transaction Errors:**
- User rejected transaction
- Insufficient gas
- Revert with reason
- Network errors

**Display:**
- Toast notifications
- Error messages in UI
- Console logging
- User-friendly explanations

---

## 10. Testing Architecture

### 10.1 Smart Contract Tests

**Test Structure:**
```
Test Suite
├── Deployment Tests
├── Access Control Tests
├── Batch Creation Tests
├── Certification Tests
├── Transfer Tests
├── Status Update Tests
└── Integration Tests
```

**Testing Framework:**
- Hardhat Network (local blockchain)
- Mocha (test runner)
- Chai (assertions)
- Hardhat Network Helpers (time travel, etc.)

### 10.2 Frontend Tests (Future)

**Potential Tests:**
- Component rendering
- User interaction
- Web3 integration
- State management
- Error handling

---

## 11. Monitoring & Observability

### 11.1 Blockchain Monitoring
- Etherscan for transaction history
- Event logs for activity tracking
- Gas usage analysis
- Error rate monitoring

### 11.2 Frontend Monitoring
- Console logs (development)
- Error tracking (Sentry)
- Analytics (Google Analytics)
- User behavior tracking

---

## 12. Future Architecture Enhancements

### 12.1 Scalability Improvements
- Layer 2 integration (Polygon, Arbitrum)
- The Graph for event indexing
- IPFS cluster for redundancy
- Backend API for complex queries

### 12.2 Feature Additions
- Multi-signature admin control
- Upgradeable contract pattern
- Oracle integration (temperature data)
- Mobile application
- Push notifications

### 12.3 Security Enhancements
- Formal verification
- Bug bounty program
- Regular audits
- Rate limiting
- DDoS protection

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Maintained by:** Metamang Group
