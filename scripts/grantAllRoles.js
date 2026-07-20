const hre = require("hardhat");

async function main() {
  const { ethers } = hre;

  const contractAddress = process.env.CONTRACT_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const targetAddress = process.env.TARGET_ADDRESS;

  if (!targetAddress || !ethers.isAddress(targetAddress)) {
    throw new Error(`Set a valid TARGET_ADDRESS (got: ${targetAddress || "<empty>"})`);
  }

  console.log("🔐 Granting ALL ROLES to address...\n");

  const contract = await hre.ethers.getContractAt("HalalWagyuChain", contractAddress);
  const [admin] = await hre.ethers.getSigners();

  console.log("Admin address:", admin.address);
  console.log("Contract address:", contractAddress);
  console.log("Target address:", targetAddress);
  console.log("\n");

  // Get all role hashes
  const FARMER_ROLE = await contract.FARMER_ROLE();
  const SLAUGHTERHOUSE_ROLE = await contract.SLAUGHTERHOUSE_ROLE();
  const AUTHORITY_ROLE = await contract.AUTHORITY_ROLE();
  const DISTRIBUTOR_ROLE = await contract.DISTRIBUTOR_ROLE();
  const RETAILER_ROLE = await contract.RETAILER_ROLE();

  const roles = [
    { name: "FARMER", hash: FARMER_ROLE },
    { name: "SLAUGHTERHOUSE", hash: SLAUGHTERHOUSE_ROLE },
    { name: "AUTHORITY", hash: AUTHORITY_ROLE },
    { name: "DISTRIBUTOR", hash: DISTRIBUTOR_ROLE },
    { name: "RETAILER", hash: RETAILER_ROLE },
  ];

  // Grant all roles
  for (const role of roles) {
    console.log(`⏳ Granting ${role.name}_ROLE...`);
    try {
      const tx = await contract.grantRole(role.hash, targetAddress);
      await tx.wait();
      console.log(`✅ ${role.name} role granted!`);
    } catch (error) {
      // Role might already be granted
      console.log(`⚠️ ${role.name} role: ${error.message.includes("already has") ? "Already granted" : error.message}`);
    }
  }

  console.log("\n🎉 Done! All roles granted to:", targetAddress);
  
  // Verify
  console.log("\n📋 Verification:");
  for (const role of roles) {
    const hasRole = await contract.roles(targetAddress, role.hash);
    console.log(`${role.name}: ${hasRole ? "✅ Has role" : "❌ No role"}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error.message);
    process.exit(1);
  });
