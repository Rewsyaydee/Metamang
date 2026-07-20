const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting HalalWagyuChain deployment (Simple)...\n");

  try {
    // Deploy using ethers v6 syntax with explicit signer
    const HalalWagyuChain = await hre.ethers.getContractFactory("HalalWagyuChain");
    console.log("📦 Deploying contract...");
    const contract = await HalalWagyuChain.deploy();
    console.log("⏳ Waiting for deployment...");
    await contract.waitForDeployment();
    
    const address = await contract.getAddress();
    console.log("✅ Contract deployed to:", address);
    
  } catch (error) {
    console.error("❌ Deployment error:", error.message);
    process.exit(1);
  }
}

main();
