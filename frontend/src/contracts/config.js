import { ethers } from 'ethers';
import contractArtifact from './HalalWagyuChain.json';

export const CONTRACT_ADDRESS = contractArtifact.address || '0xa936a2eEDA15D69FDc4B476135F934FaE5911239';
export const CONTRACT_ABI = contractArtifact.abi || [];

export const NETWORK_CONFIG = {
  sepolia: {
    chainId: '0xaa36a7',
    chainName: 'Sepolia Test Network',
    rpcUrls: ['https://rpc.sepolia.org'],
    blockExplorerUrls: ['https://sepolia.etherscan.io'],
    nativeCurrency: {
      name: 'Sepolia ETH',
      symbol: 'ETH',
      decimals: 18
    }
  },
  localhost: {
    chainId: '0x7a69',
    chainName: 'Hardhat Local',
    rpcUrls: ['http://127.0.0.1:8545']
  }
};

export const ROLES = {
  FARMER: ethers.keccak256(ethers.toUtf8Bytes('FARMER')),
  SLAUGHTERHOUSE: ethers.keccak256(ethers.toUtf8Bytes('SLAUGHTERHOUSE')),
  AUTHORITY: ethers.keccak256(ethers.toUtf8Bytes('AUTHORITY')),
  DISTRIBUTOR: ethers.keccak256(ethers.toUtf8Bytes('DISTRIBUTOR')),
  RETAILER: ethers.keccak256(ethers.toUtf8Bytes('RETAILER'))
};

export const ROLE_NAMES = {
  [ROLES.FARMER]: 'Farmer',
  [ROLES.SLAUGHTERHOUSE]: 'Slaughterhouse',
  [ROLES.AUTHORITY]: 'Halal Authority',
  [ROLES.DISTRIBUTOR]: 'Distributor',
  [ROLES.RETAILER]: 'Retailer'
};

export const STATUS = {
  0: 'Created',
  1: 'Slaughtered',
  2: 'Certified Halal',
  3: 'In Transit',
  4: 'At Retailer',
  5: 'Sold'
};
