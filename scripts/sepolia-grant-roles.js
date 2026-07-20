const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0x10852194B6FD3591cF625B4fAa465a737070e98A"; // Your deployed address
  const YOUR_ADDRESS = "0x4600FAFAED16eDd8f78CCB7AF7d8c4080df47b8a"; // Your MetaMask wallet
  
  const contract = await hre.ethers.getContractAt("HalalWagyuChain", CONTRACT_ADDRESS);
  
  console.log("Granting roles to:", YOUR_ADDRESS);
  
  // Grant all roles
  const roles = {
    FARMER: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('FARMER')),
    SLAUGHTERHOUSE: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('SLAUGHTERHOUSE')),
    AUTHORITY: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('AUTHORITY')),
    DISTRIBUTOR: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('DISTRIBUTOR')),
    RETAILER: hre.ethers.keccak256(hre.ethers.toUtf8Bytes('RETAILER'))
  };
  
  for (const [roleName, roleHash] of Object.entries(roles)) {
    console.log(`Granting ${roleName}...`);
    const tx = await contract.grantRole(roleHash, YOUR_ADDRESS);
    await tx.wait();
    console.log(`✓ ${roleName} granted`);
  }
  
  console.log("All roles granted!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});