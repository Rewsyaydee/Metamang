const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("HalalWagyuChain - Supply Chain Management Tests", function () {
  
  // Fixture for deploying the contract
  async function deployContractFixture() {
    const [admin, farmer, slaughterhouse, authority, distributor, retailer, consumer] = await ethers.getSigners();
    
    const HalalWagyuChain = await ethers.getContractFactory("HalalWagyuChain");
    const contract = await HalalWagyuChain.deploy();
    await contract.waitForDeployment();

    // Get role hashes
    const FARMER_ROLE = await contract.FARMER_ROLE();
    const SLAUGHTERHOUSE_ROLE = await contract.SLAUGHTERHOUSE_ROLE();
    const AUTHORITY_ROLE = await contract.AUTHORITY_ROLE();
    const DISTRIBUTOR_ROLE = await contract.DISTRIBUTOR_ROLE();
    const RETAILER_ROLE = await contract.RETAILER_ROLE();

    // Grant roles to test accounts
    await contract.connect(admin).grantRole(FARMER_ROLE, farmer.address);
    await contract.connect(admin).grantRole(SLAUGHTERHOUSE_ROLE, slaughterhouse.address);
    await contract.connect(admin).grantRole(AUTHORITY_ROLE, authority.address);
    await contract.connect(admin).grantRole(DISTRIBUTOR_ROLE, distributor.address);
    await contract.connect(admin).grantRole(RETAILER_ROLE, retailer.address);

    return { 
      contract, 
      admin, 
      farmer,
      slaughterhouse,
      authority, 
      distributor, 
      retailer, 
      consumer,
      FARMER_ROLE,
      SLAUGHTERHOUSE_ROLE,
      AUTHORITY_ROLE,
      DISTRIBUTOR_ROLE,
      RETAILER_ROLE
    };
  }

  describe("Test 1: End-to-End Supply Chain Flow", function () {
    it("Should successfully track a batch through the complete supply chain lifecycle", async function () {
      const { contract, farmer, slaughterhouse, authority, distributor, retailer } = await loadFixture(deployContractFixture);
      
      const batchId = "BATCH-WAGYU-2026-001";
      const productName = "Premium Halal Wagyu Beef A5";
      const certHash = "QmT5NvUtoM5nWFfrQdVrFtvGfKFmG7AHE8P34isapyhCxX";

      // Step 1: Farmer creates batch
      console.log("\n    🚜 Step 1: Farmer creates batch...");
      await expect(contract.connect(farmer).createBatch(batchId, productName))
        .to.emit(contract, "BatchCreated")
        .withArgs(batchId, productName, farmer.address);

      let batch = await contract.getBatch(batchId);
      expect(batch.productName).to.equal(productName);
      expect(batch.farmer).to.equal(farmer.address);
      expect(batch.status).to.equal("Created");
      console.log("    ✅ Batch created successfully");

      // Step 2: Slaughterhouse confirms slaughter
      console.log("    🔪 Step 2: Slaughterhouse confirms slaughter...");
      await expect(contract.connect(slaughterhouse).confirmSlaughter(batchId))
        .to.emit(contract, "SlaughterConfirmed")
        .withArgs(batchId, slaughterhouse.address);

      batch = await contract.getBatch(batchId);
      expect(batch.slaughterhouse).to.equal(slaughterhouse.address);
      expect(batch.status).to.equal("Slaughtered");
      console.log("    ✅ Slaughter confirmed");

      // Step 3: Slaughterhouse transfers to Authority
      console.log("    📋 Step 3: Slaughterhouse transfers to Authority...");
      await expect(contract.connect(slaughterhouse).transferToAuthority(batchId, authority.address))
        .to.emit(contract, "TransferredToAuthority")
        .withArgs(batchId, slaughterhouse.address, authority.address);

      batch = await contract.getBatch(batchId);
      expect(batch.currentOwner).to.equal(authority.address);
      console.log("    ✅ Transferred to authority");

      // Step 4: Authority certifies batch (Halal)
      console.log("    ✅ Step 4: Authority certifies as Halal...");
      await expect(contract.connect(authority).setHalalCertificate(batchId, certHash))
        .to.emit(contract, "HalalCertified")
        .withArgs(batchId, certHash, authority.address);

      batch = await contract.getBatch(batchId);
      expect(batch.halalCertHash).to.equal(certHash);
      expect(batch.status).to.equal("Certified Halal");
      console.log("    ✅ Halal certification added");

      // Step 5: Authority transfers to Distributor
      console.log("    🚚 Step 5: Authority transfers to Distributor...");
      await expect(contract.connect(authority).transferToDistributor(batchId, distributor.address))
        .to.emit(contract, "BatchTransferred")
        .withArgs(batchId, authority.address, distributor.address);

      batch = await contract.getBatch(batchId);
      expect(batch.currentOwner).to.equal(distributor.address);
      console.log("    ✅ Transferred to distributor");

      // Step 6: Distributor updates status to InTransit
      console.log("    📍 Step 6: Distributor updates status...");
      await contract.connect(distributor).updateStatus(batchId, 3); // InTransit
      batch = await contract.getBatch(batchId);
      expect(batch.status).to.equal("In Transit");
      console.log("    ✅ Status updated to In Transit");

      // Step 7: Distributor transfers to Retailer
      console.log("    🏪 Step 7: Transfer to Retailer...");
      await expect(contract.connect(distributor).transferBatch(batchId, retailer.address))
        .to.emit(contract, "BatchTransferred")
        .withArgs(batchId, distributor.address, retailer.address);

      batch = await contract.getBatch(batchId);
      expect(batch.currentOwner).to.equal(retailer.address);
      console.log("    ✅ Transferred to retailer");

      // Step 8: Retailer updates status to AtRetailer
      console.log("    📦 Step 8: Retailer receives batch...");
      await contract.connect(retailer).updateStatus(batchId, 4); // AtRetailer
      batch = await contract.getBatch(batchId);
      expect(batch.status).to.equal("At Retailer");
      console.log("    ✅ Batch at retailer location");

      // Final verification
      const finalBatch = await contract.getBatch(batchId);
      expect(finalBatch.productName).to.equal(productName);
      expect(finalBatch.farmer).to.equal(farmer.address);
      expect(finalBatch.slaughterhouse).to.equal(slaughterhouse.address);
      expect(finalBatch.currentOwner).to.equal(retailer.address);
      expect(finalBatch.halalCertHash).to.equal(certHash);
      
      console.log("\n    🎉 Complete supply chain flow verified successfully!");
    });
  });

  describe("Test 2: Role-Based Access Control", function () {
    it("Should enforce role-based permissions correctly across all operations", async function () {
      const { contract, farmer, slaughterhouse, authority, consumer, FARMER_ROLE, SLAUGHTERHOUSE_ROLE, AUTHORITY_ROLE } = 
        await loadFixture(deployContractFixture);
      
      const batchId = "BATCH-SECURITY-TEST-001";
      const productName = "Security Test Wagyu";

      console.log("\n    🔒 Testing role-based access control...");

      // Test 1: Non-farmer cannot create batch
      console.log("    ❌ Test: Consumer cannot create batch...");
      await expect(
        contract.connect(consumer).createBatch(batchId, productName)
      ).to.be.revertedWith("Caller does not have required role");
      console.log("    ✅ Access denied as expected");

      // Test 2: Farmer can create batch
      console.log("    ✅ Test: Farmer can create batch...");
      await expect(contract.connect(farmer).createBatch(batchId, productName))
        .to.emit(contract, "BatchCreated");
      console.log("    ✅ Batch created successfully");

      // Test 3: Non-slaughterhouse cannot confirm slaughter
      console.log("    ❌ Test: Consumer cannot confirm slaughter...");
      await expect(
        contract.connect(consumer).confirmSlaughter(batchId)
      ).to.be.revertedWith("Caller does not have required role");
      console.log("    ✅ Access denied as expected");

      // Test 4: Slaughterhouse can confirm slaughter
      console.log("    ✅ Test: Slaughterhouse can confirm slaughter...");
      await expect(contract.connect(slaughterhouse).confirmSlaughter(batchId))
        .to.emit(contract, "SlaughterConfirmed");
      console.log("    ✅ Slaughter confirmed successfully");

      // Test 5: Non-slaughterhouse cannot transfer to authority
      console.log("    ❌ Test: Non-slaughterhouse cannot transfer to authority...");
      await expect(
        contract.connect(consumer).transferToAuthority(batchId, authority.address)
      ).to.be.revertedWith("Caller does not have required role");
      console.log("    ✅ Access denied as expected");

      // Test 6: Slaughterhouse can transfer to authority
      console.log("    ✅ Test: Slaughterhouse can transfer to authority...");
      await expect(contract.connect(slaughterhouse).transferToAuthority(batchId, authority.address))
        .to.emit(contract, "TransferredToAuthority");
      console.log("    ✅ Transfer to authority successful");

      // Test 7: Non-authority cannot certify
      console.log("    ❌ Test: Consumer cannot certify batch...");
      await expect(
        contract.connect(consumer).setHalalCertificate(batchId, "hash123")
      ).to.be.revertedWith("Caller does not have required role");
      console.log("    ✅ Access denied as expected");

      // Test 8: Authority can certify
      console.log("    ✅ Test: Authority can certify batch...");
      await expect(contract.connect(authority).setHalalCertificate(batchId, "QmCertHash"))
        .to.emit(contract, "HalalCertified");
      console.log("    ✅ Certification successful");

      // Verify role assignments
      const farmerHasRole = await contract.roles(farmer.address, FARMER_ROLE);
      const slaughterhouseHasRole = await contract.roles(slaughterhouse.address, SLAUGHTERHOUSE_ROLE);
      const authorityHasRole = await contract.roles(authority.address, AUTHORITY_ROLE);
      const consumerHasFarmerRole = await contract.roles(consumer.address, FARMER_ROLE);

      expect(farmerHasRole).to.be.true;
      expect(slaughterhouseHasRole).to.be.true;
      expect(authorityHasRole).to.be.true;
      expect(consumerHasFarmerRole).to.be.false;

      console.log("\n    🎉 All role-based access controls working correctly!");
    });
  });

  describe("Test 3: Data Integrity and Certificate Immutability", function () {
    it("Should maintain data integrity and prevent certificate tampering", async function () {
      const { contract, farmer, slaughterhouse, authority } = await loadFixture(deployContractFixture);
      
      const batchId = "BATCH-INTEGRITY-001";
      const batchId2 = "BATCH-CERT-IMMUTABILITY-001";
      const productName = "Premium Wagyu A5 Grade";
      const certHash1 = "QmFirstCertificateHash";
      const certHash2 = "QmSecondCertificateHash";

      console.log("\n    🔐 Testing data integrity and immutability...");

      // Create batch
      console.log("    🚜 Creating batch...");
      await contract.connect(farmer).createBatch(batchId, productName);
      const creationTime = (await ethers.provider.getBlock("latest")).timestamp;
      console.log("    ✅ Batch created");

      // Test 1: Cannot create duplicate batch
      console.log("    ❌ Test: Cannot create duplicate batch ID...");
      await expect(
        contract.connect(farmer).createBatch(batchId, "Another Product")
      ).to.be.revertedWith("Batch ID already exists");
      console.log("    ✅ Duplicate prevented");

      // Test 2: Confirm slaughter
      console.log("    🔪 Test: Confirming slaughter...");
      await contract.connect(slaughterhouse).confirmSlaughter(batchId);
      let batch = await contract.getBatch(batchId);
      expect(batch.slaughterhouse).to.equal(slaughterhouse.address);
      console.log("    ✅ Slaughter confirmed");

      // Test 3: Transfer to authority
      console.log("    📋 Test: Transferring to authority...");
      await contract.connect(slaughterhouse).transferToAuthority(batchId, authority.address);
      batch = await contract.getBatch(batchId);
      expect(batch.currentOwner).to.equal(authority.address);
      console.log("    ✅ Transferred to authority");

      // Test 4: Certificate can only be set once (using separate batch for immutability test)
      console.log("    📋 Test: Creating batch for certificate immutability test...");
      await contract.connect(farmer).createBatch(batchId2, productName);
      await contract.connect(slaughterhouse).confirmSlaughter(batchId2);
      await contract.connect(slaughterhouse).transferToAuthority(batchId2, authority.address);
      console.log("    ✅ Second batch prepared");

      console.log("    📋 Test: Setting initial certificate...");
      await contract.connect(authority).setHalalCertificate(batchId2, certHash1);
      batch = await contract.getBatch(batchId2);
      expect(batch.halalCertHash).to.equal(certHash1);
      console.log("    ✅ Certificate set");

      console.log("    ❌ Test: Cannot modify existing certificate...");
      await expect(
        contract.connect(authority).setHalalCertificate(batchId2, certHash2)
      ).to.be.revertedWith("Certificate already issued");
      console.log("    ✅ Certificate immutability enforced");

      // Test 5: Verify all data persists correctly
      console.log("    🔍 Test: Verifying data persistence...");
      batch = await contract.getBatch(batchId2);
      
      expect(batch.productName).to.equal(productName);
      expect(batch.farmer).to.equal(farmer.address);
      expect(batch.slaughterhouse).to.equal(slaughterhouse.address);
      expect(batch.currentOwner).to.equal(authority.address);
      expect(batch.halalCertHash).to.equal(certHash1);
      expect(batch.createdAt).to.be.closeTo(creationTime, 10);
      console.log("    ✅ All data persisted correctly");

      // Test 6: Cannot get non-existent batch
      console.log("    ❌ Test: Cannot query non-existent batch...");
      await expect(
        contract.getBatch("NON-EXISTENT-BATCH")
      ).to.be.revertedWith("Batch does not exist");
      console.log("    ✅ Non-existent batch rejected");

      // Test 7: Empty inputs validation
      console.log("    ❌ Test: Empty batch ID rejected...");
      await expect(
        contract.connect(farmer).createBatch("", productName)
      ).to.be.revertedWith("Batch ID cannot be empty");
      console.log("    ✅ Empty input validation working");

      console.log("\n    🎉 Data integrity and immutability verified successfully!");
    });
  });

  // Additional helper tests
  describe("Deployment and Initialization", function () {
    it("Should set the deployer as admin with all roles", async function () {
      const { contract, admin, FARMER_ROLE, SLAUGHTERHOUSE_ROLE, AUTHORITY_ROLE, DISTRIBUTOR_ROLE, RETAILER_ROLE } = 
        await loadFixture(deployContractFixture);

      expect(await contract.admin()).to.equal(admin.address);
      expect(await contract.roles(admin.address, FARMER_ROLE)).to.be.true;
      expect(await contract.roles(admin.address, SLAUGHTERHOUSE_ROLE)).to.be.true;
      expect(await contract.roles(admin.address, AUTHORITY_ROLE)).to.be.true;
      expect(await contract.roles(admin.address, DISTRIBUTOR_ROLE)).to.be.true;
      expect(await contract.roles(admin.address, RETAILER_ROLE)).to.be.true;
    });

    it("Should generate correct role hashes", async function () {
      const { contract } = await loadFixture(deployContractFixture);

      const expectedFarmerRole = ethers.keccak256(ethers.toUtf8Bytes("FARMER"));
      const expectedSlaughterhouseRole = ethers.keccak256(ethers.toUtf8Bytes("SLAUGHTERHOUSE"));
      const expectedAuthorityRole = ethers.keccak256(ethers.toUtf8Bytes("AUTHORITY"));
      
      expect(await contract.FARMER_ROLE()).to.equal(expectedFarmerRole);
      expect(await contract.SLAUGHTERHOUSE_ROLE()).to.equal(expectedSlaughterhouseRole);
      expect(await contract.AUTHORITY_ROLE()).to.equal(expectedAuthorityRole);
    });
  });
});
