# Halal Wagyu Supply Chain - Use Case & Architecture Diagrams

## Use Case Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Halal Wagyu Supply Chain System                       │
└─────────────────────────────────────────────────────────────────────────┘

        Producer              Halal Authority        Distributor
           │                        │                     │
           │                        │                     │
      ┌────▼────┐             ┌─────▼─────┐        ┌─────▼─────┐
      │         │             │           │        │           │
      │  🏭     │             │    ✅     │        │    🚚     │
      │         │             │           │        │           │
      └────┬────┘             └─────┬─────┘        └─────┬─────┘
           │                        │                     │
           │                        │                     │
           ├─ Create Batch         ├─ Issue Certificate  ├─ Update Status
           ├─ Transfer Batch       ├─ Verify Batch       ├─ Transfer to Retailer
           ├─ View Batch           └─ View Details       └─ Track Shipment
           └─ Generate QR Code
           │
           │
      ┌────▼────────────────────────────────────────────────┐
      │                                                      │
      │        HalalWagyuChain Smart Contract               │
      │        (Ethereum Blockchain)                        │
      │                                                      │
      │  • Role-Based Access Control                        │
      │  • Batch Lifecycle Management                       │
      │  • Halal Certification (IPFS)                       │
      │  • Ownership Transfer                               │
      │  • Status Tracking (5 stages)                       │
      │  • Event Emission                                   │
      │                                                      │
      └────┬────────────────────────────────────────────────┘
           │
           │
      ┌────┴────┐             ┌──────────┐
      │         │             │          │
      │  🏪     │             │    👤    │
      │         │             │          │
      └────┬────┘             └────┬─────┘
           │                       │
      Retailer                Consumer
           │                       │
           │                       │
           ├─ Receive Batch        ├─ Track Product
           ├─ Mark as Sold         ├─ View Journey
           ├─ Verify Inventory     ├─ Verify Certificate
           └─ View History         └─ Scan QR Code
```

## Sequence Diagram - Complete Supply Chain Flow

```
Producer    Authority    Distributor    Retailer    Consumer    Blockchain
   │             │            │            │            │             │
   │ Create      │            │            │            │             │
   │ Batch       │            │            │            │             │
   ├─────────────────────────────────────────────────────────────────>│
   │             │            │            │            │   BatchCreated Event
   │<────────────────────────────────────────────────────────────────┤
   │             │            │            │            │             │
   │             │  Certify   │            │            │             │
   │             │  Halal     │            │            │             │
   │             ├────────────────────────────────────────────────────>│
   │             │            │            │            │  HalalCertified Event
   │             │<───────────────────────────────────────────────────┤
   │             │            │            │            │             │
   │ Transfer    │            │            │            │             │
   │ to          │            │            │            │             │
   │ Distributor │            │            │            │             │
   ├─────────────────────────────────────────────────────────────────>│
   │             │            │            │            │   BatchTransferred Event
   │<────────────────────────────────────────────────────────────────┤
   │             │            │            │            │             │
   │             │            │  Update    │            │             │
   │             │            │  Status    │            │             │
   │             │            │  InTransit │            │             │
   │             │            ├────────────────────────────────────────>│
   │             │            │            │            │   StatusUpdated Event
   │             │            │<───────────────────────────────────────┤
   │             │            │            │            │             │
   │             │            │  Transfer  │            │             │
   │             │            │  to        │            │             │
   │             │            │  Retailer  │            │             │
   │             │            ├────────────────────────────────────────>│
   │             │            │            │            │   BatchTransferred Event
   │             │            │<───────────────────────────────────────┤
   │             │            │            │            │             │
   │             │            │            │  Receive   │             │
   │             │            │            │  Batch     │             │
   │             │            │            ├────────────────────────────>│
   │             │            │            │            │   StatusUpdated Event
   │             │            │            │<───────────────────────────┤
   │             │            │            │            │             │
   │             │            │            │  Mark      │             │
   │             │            │            │  as Sold   │             │
   │             │            │            ├────────────────────────────>│
   │             │            │            │            │   StatusUpdated Event
   │             │            │            │<───────────────────────────┤
   │             │            │            │            │             │
   │             │            │            │            │  Track      │
   │             │            │            │            │  Product    │
   │             │            │            │            ├─────────────>│
   │             │            │            │            │  Batch Data │
   │             │            │            │            │<────────────┤
   │             │            │            │            │             │
```

## Component Architecture Diagram

```
┌───────────────────────────────────────────────────────────────────┐
│                         FRONTEND LAYER                             │
│                                                                    │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                        App.js (Main)                        │ │
│  │  • Wallet Connection                                        │ │
│  │  • Role Selection                                           │ │
│  │  • Route Management                                         │ │
│  └────────────┬────────────────────────────────────────────────┘ │
│               │                                                   │
│    ┌──────────┴──────────┐                                       │
│    │                     │                                       │
│  ┌─▼──────────┐    ┌─────▼────────┐                             │
│  │ Components │    │  Web3Service │                             │
│  │            │    │              │                             │
│  │ • Producer │    │ • Provider   │                             │
│  │ • Authority│    │ • Signer     │                             │
│  │ • Distribtr│    │ • Contract   │                             │
│  │ • Retailer │    │ • Events     │                             │
│  │ • Consumer │    │ • Utilities  │                             │
│  └────────────┘    └──────┬───────┘                             │
│                           │                                       │
└───────────────────────────┼───────────────────────────────────────┘
                            │
                 ethers.js  │  JSON-RPC
                            │
┌───────────────────────────┼───────────────────────────────────────┐
│                           │        BLOCKCHAIN LAYER               │
│                    ┌──────▼───────┐                              │
│                    │   MetaMask   │                              │
│                    │    Wallet    │                              │
│                    └──────┬───────┘                              │
│                           │                                       │
│                    ┌──────▼───────┐                              │
│                    │   Ethereum   │                              │
│                    │   Network    │                              │
│                    │  (Sepolia)   │                              │
│                    └──────┬───────┘                              │
│                           │                                       │
│  ┌────────────────────────▼────────────────────────┐            │
│  │       HalalWagyuChain Smart Contract            │            │
│  │                                                  │            │
│  │  ┌───────────┐  ┌────────────┐  ┌───────────┐ │            │
│  │  │   Roles   │  │   Batches  │  │  Events   │ │            │
│  │  │  Mapping  │  │  Mapping   │  │ Emitter   │ │            │
│  │  └───────────┘  └────────────┘  └───────────┘ │            │
│  │                                                  │            │
│  │  Functions:                                     │            │
│  │  • createBatch()                                │            │
│  │  • setHalalCertificate()                        │            │
│  │  • transferBatch()                              │            │
│  │  • updateStatus()                               │            │
│  │  • getBatch()                                   │            │
│  │  • grantRole()                                  │            │
│  └──────────────────────────────────────────────────┘            │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
                            │
                            │
┌───────────────────────────▼───────────────────────────────────────┐
│                    EXTERNAL SERVICES                              │
│                                                                    │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │     IPFS     │    │  Etherscan   │    │   Infura/    │       │
│  │  Certificate │    │   Verifier   │    │   Alchemy    │       │
│  │   Storage    │    │              │    │  RPC Provider│       │
│  └──────────────┘    └──────────────┘    └──────────────┘       │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        CREATE BATCH FLOW                          │
└──────────────────────────────────────────────────────────────────┘

Producer UI
    │
    │ Enter Batch ID & Product Name
    │
    ▼
Validation
    │
    │ Check inputs
    │
    ▼
Web3Service.createBatch()
    │
    │ Call contract method
    │
    ▼
MetaMask
    │
    │ Sign transaction
    │
    ▼
Ethereum Network
    │
    │ Broadcast & mine
    │
    ▼
Smart Contract
    │
    ├─ Verify PRODUCER_ROLE
    ├─ Check batch doesn't exist
    ├─ Create Batch struct
    ├─ Store in mapping
    ├─ Emit BatchCreated event
    │
    ▼
Transaction Receipt
    │
    ├─ Success notification
    ├─ Update UI
    └─ Enable QR generation

┌──────────────────────────────────────────────────────────────────┐
│                    HALAL CERTIFICATION FLOW                       │
└──────────────────────────────────────────────────────────────────┘

Authority UI
    │
    │ Enter Batch ID & IPFS Hash
    │
    ▼
Web3Service.setHalalCertificate()
    │
    ▼
Smart Contract
    │
    ├─ Verify AUTHORITY_ROLE
    ├─ Check batch exists
    ├─ Verify cert not already set
    ├─ Store certHash (immutable)
    ├─ Update status to Certified
    ├─ Emit HalalCertified event
    │
    ▼
Blockchain Storage
    │
    └─ Certificate hash permanently recorded

┌──────────────────────────────────────────────────────────────────┐
│                     CONSUMER TRACKING FLOW                        │
└──────────────────────────────────────────────────────────────────┘

Consumer UI
    │
    │ Enter Batch ID or Scan QR
    │
    ▼
Web3Service.getBatch()
    │
    │ Query blockchain
    │
    ▼
Smart Contract
    │
    ├─ Check batch exists
    ├─ Return batch data
    │
    ▼
Frontend Processing
    │
    ├─ Format addresses
    ├─ Convert timestamps
    ├─ Build timeline
    ├─ Verify certification
    │
    ▼
Display to Consumer
    │
    ├─ Product details
    ├─ Supply chain journey
    ├─ Certification status
    ├─ Timeline visualization
    └─ QR code for sharing
```

## State Transition Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                    BATCH STATUS LIFECYCLE                            │
└─────────────────────────────────────────────────────────────────────┘

                        ┌──────────────┐
                        │   Produced   │ ◄── createBatch()
                        │   Status: 0  │     (Producer)
                        └──────┬───────┘
                               │
                               │ setHalalCertificate()
                               │ (Authority)
                               │
                        ┌──────▼───────┐
                        │   Certified  │
                        │   Status: 1  │
                        └──────┬───────┘
                               │
                               │ transferBatch() → Distributor
                               │ updateStatus(2)
                               │
                        ┌──────▼───────┐
                        │  In Transit  │
                        │   Status: 2  │
                        └──────┬───────┘
                               │
                               │ transferBatch() → Retailer
                               │ updateStatus(3)
                               │
                        ┌──────▼───────┐
                        │ At Retailer  │
                        │   Status: 3  │
                        └──────┬───────┘
                               │
                               │ updateStatus(4)
                               │ (Retailer)
                               │
                        ┌──────▼───────┐
                        │     Sold     │
                        │   Status: 4  │
                        └──────────────┘
                              (Final)

Status Values:
  0 = Produced
  1 = Certified Halal
  2 = In Transit
  3 = At Retailer
  4 = Sold

Transition Rules:
  • Only current owner can update status
  • Only current owner can transfer batch
  • Certificate can only be set once (immutable)
  • Status cannot go backwards
```

## Network Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT ARCHITECTURE                        │
└──────────────────────────────────────────────────────────────────┘

Development Environment:
┌─────────────────┐
│ Local Machine   │
│  ┌───────────┐  │
│  │ Frontend  │  │ ←→ localhost:3000
│  └─────┬─────┘  │
│        │        │
│  ┌─────▼─────┐  │
│  │ Hardhat   │  │ ←→ localhost:8545
│  │ Node      │  │
│  └───────────┘  │
└─────────────────┘

Testnet Environment:
┌─────────────────┐         ┌──────────────┐
│ Frontend        │         │              │
│ (localhost or   │◄───────►│  MetaMask    │
│  hosted)        │         │              │
└────────┬────────┘         └──────┬───────┘
         │                         │
         │                         │
         │  JSON-RPC               │
         └─────────┬───────────────┘
                   │
            ┌──────▼───────┐
            │   Sepolia    │
            │   Testnet    │
            └──────┬───────┘
                   │
        ┌──────────┼──────────┐
        │          │          │
   ┌────▼───┐ ┌───▼────┐ ┌───▼────────┐
   │Contract│ │Etherscan│ │ RPC Node   │
   │        │ │Verifier │ │(Infura/    │
   │        │ │         │ │ Alchemy)   │
   └────────┘ └─────────┘ └────────────┘
```

---

**Diagram Legend:**

```
│  │  : Vertical connection
───  : Horizontal connection
▼  ▲  : Data flow direction
┌──┐ : Component boundary
◄──► : Bidirectional communication
```

These diagrams represent the complete architecture of the Halal Wagyu Supply Chain dApp, showing all interactions, flows, and components.
