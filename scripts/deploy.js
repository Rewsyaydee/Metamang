const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting HalalWagyuChain deployment...\n");

  // Get the deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "ETH\n");

  // Deploy the contract
  console.log("📦 Deploying HalalWagyuChain contract...");
  const HalalWagyuChain = await hre.ethers.getContractFactory("HalalWagyuChain");
  const contract = await HalalWagyuChain.deploy();
  
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();

  console.log("✅ HalalWagyuChain deployed to:", contractAddress);
  console.log("👤 Admin/Deployer:", deployer.address);
  
  // Verify roles
  const FARMER_ROLE = await contract.FARMER_ROLE();
  const SLAUGHTERHOUSE_ROLE = await contract.SLAUGHTERHOUSE_ROLE();
  const AUTHORITY_ROLE = await contract.AUTHORITY_ROLE();
  const DISTRIBUTOR_ROLE = await contract.DISTRIBUTOR_ROLE();
  const RETAILER_ROLE = await contract.RETAILER_ROLE();

  console.log("\n📋 Role Hashes:");
  console.log("  FARMER_ROLE:", FARMER_ROLE);
  console.log("  SLAUGHTERHOUSE_ROLE:", SLAUGHTERHOUSE_ROLE);
  console.log("  AUTHORITY_ROLE:", AUTHORITY_ROLE);
  console.log("  DISTRIBUTOR_ROLE:", DISTRIBUTOR_ROLE);
  console.log("  RETAILER_ROLE:", RETAILER_ROLE);

  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    roles: {
      FARMER_ROLE: FARMER_ROLE,
      SLAUGHTERHOUSE_ROLE: SLAUGHTERHOUSE_ROLE,
      AUTHORITY_ROLE: AUTHORITY_ROLE,
      DISTRIBUTOR_ROLE: DISTRIBUTOR_ROLE,
      RETAILER_ROLE: RETAILER_ROLE
    }
  };

  const fs = require("fs");
  const path = require("path");
  
  // Save to deployments folder
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }
  
  fs.writeFileSync(
    path.join(deploymentsDir, `${hre.network.name}.json`),
    JSON.stringify(deploymentInfo, null, 2)
  );

  // Save contract ABI and address for frontend
  const artifactsPath = path.join(__dirname, "..", "artifacts", "contracts", "HalalWagyuChain.sol", "HalalWagyuChain.json");
  const artifact = JSON.parse(fs.readFileSync(artifactsPath, "utf8"));
  
  const frontendConfigDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  if (!fs.existsSync(frontendConfigDir)) {
    fs.mkdirSync(frontendConfigDir, { recursive: true });
  }
  
  fs.writeFileSync(
    path.join(frontendConfigDir, "HalalWagyuChain.json"),
    JSON.stringify({
      address: contractAddress,
      abi: artifact.abi
    }, null, 2)
  );

  console.log("\n💾 Deployment info saved to deployments/" + hre.network.name + ".json");
  console.log("💾 Contract ABI saved to frontend/src/contracts/HalalWagyuChain.json");

  // Verification instructions
  if (hre.network.name === "sepolia") {
    console.log("\n🔍 To verify the contract on Etherscan, run:");
    console.log(`npx hardhat verify --network sepolia ${contractAddress}`);
  }

  console.log("\n✨ Deployment completed successfully!");
  console.log("\n⚠️  Next steps:");
  console.log("  1. Update frontend/.env with REACT_APP_CONTRACT_ADDRESS=" + contractAddress);
  console.log("  2. Grant roles to other addresses using grantRole() function");
  console.log("  3. Start the frontend: npm run frontend");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
