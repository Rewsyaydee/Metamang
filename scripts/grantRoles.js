const hre = require("hardhat");

async function main() {
  const { ethers } = hre;

  const contractAddress = process.env.CONTRACT_ADDRESS;
  const targetAddress = process.env.TARGET_ADDRESS;
  const roleInput = (process.env.TARGET_ROLE || "FARMER").toUpperCase();

  if (!contractAddress || !ethers.isAddress(contractAddress)) {
    throw new Error(`Set a valid CONTRACT_ADDRESS (got: ${contractAddress || "<empty>"})`);
  }

  if (!targetAddress || !ethers.isAddress(targetAddress)) {
    throw new Error(`Set a valid TARGET_ADDRESS (got: ${targetAddress || "<empty>"})`);
  }
  
  console.log("🔐 Granting roles to addresses...\n");

  const contract = await hre.ethers.getContractAt("HalalWagyuChain", contractAddress);
  const [admin] = await hre.ethers.getSigners();

  console.log("Admin address:", admin.address);
  console.log("Contract address:", contractAddress);
  console.log("Target address:", targetAddress);
  console.log("Requested role:", roleInput, "\n");

  // Get role hashes
  const FARMER_ROLE = await contract.FARMER_ROLE();
  const SLAUGHTERHOUSE_ROLE = await contract.SLAUGHTERHOUSE_ROLE();
  const AUTHORITY_ROLE = await contract.AUTHORITY_ROLE();
  const DISTRIBUTOR_ROLE = await contract.DISTRIBUTOR_ROLE();
  const RETAILER_ROLE = await contract.RETAILER_ROLE();

  const roleMap = {
    FARMER: FARMER_ROLE,
    SLAUGHTERHOUSE: SLAUGHTERHOUSE_ROLE,
    AUTHORITY: AUTHORITY_ROLE,
    DISTRIBUTOR: DISTRIBUTOR_ROLE,
    RETAILER: RETAILER_ROLE,
  };

  const roleToGrant = roleMap[roleInput];

  if (!roleToGrant) {
    throw new Error(
      `TARGET_ROLE must be one of FARMER | SLAUGHTERHOUSE | AUTHORITY | DISTRIBUTOR | RETAILER (got: ${roleInput})`
    );
  }

  console.log(`Granting ${roleInput}_ROLE...`);
  const tx = await contract.grantRole(roleToGrant, targetAddress);
  await tx.wait();
  console.log(`✅ ${roleInput}_ROLE granted`);

  // Check if role was granted
  const hasRole = await contract.roles(targetAddress, roleToGrant);
  console.log("Verification:", hasRole ? "✅ Role granted successfully" : "❌ Role not granted");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
