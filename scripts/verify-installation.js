const fs = require('fs');
const path = require('path');

console.log('\n🔍 Halal Wagyu Supply Chain - Installation Verification\n');
console.log('═'.repeat(60));

let errors = 0;
let warnings = 0;

// Check Node.js version
console.log('\n📦 Checking Node.js version...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
if (majorVersion >= 16) {
  console.log(`✅ Node.js ${nodeVersion} (Good)`);
} else {
  console.log(`❌ Node.js ${nodeVersion} (Require v16+)`);
  errors++;
}

// Check if required files exist
console.log('\n📁 Checking project structure...');
const requiredFiles = [
  'contracts/HalalWagyuChain.sol',
  'scripts/deploy.js',
  'scripts/grantRoles.js',
  'test/HalalWagyuChain.test.js',
  'hardhat.config.js',
  'package.json',
  'frontend/package.json',
  'frontend/src/App.js',
  'frontend/src/services/web3Service.js'
];

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} (Missing)`);
    errors++;
  }
});

// Check if node_modules exist
console.log('\n📚 Checking dependencies...');
if (fs.existsSync('node_modules')) {
  console.log('✅ Backend dependencies installed');
} else {
  console.log('⚠️  Backend dependencies not installed');
  console.log('   Run: npm install');
  warnings++;
}

if (fs.existsSync('frontend/node_modules')) {
  console.log('✅ Frontend dependencies installed');
} else {
  console.log('⚠️  Frontend dependencies not installed');
  console.log('   Run: cd frontend && npm install');
  warnings++;
}

// Check .env file
console.log('\n🔐 Checking configuration...');
if (fs.existsSync('.env')) {
  console.log('✅ .env file exists');
  const envContent = fs.readFileSync('.env', 'utf8');
  if (envContent.includes('your_private_key_here')) {
    console.log('⚠️  .env file needs configuration');
    console.log('   Update PRIVATE_KEY, SEPOLIA_RPC_URL, etc.');
    warnings++;
  }
} else {
  console.log('⚠️  .env file not found');
  console.log('   Run: cp .env.example .env');
  warnings++;
}

if (fs.existsSync('frontend/.env')) {
  console.log('✅ Frontend .env file exists');
  const frontendEnv = fs.readFileSync('frontend/.env', 'utf8');
  if (frontendEnv.includes('YOUR_CONTRACT_ADDRESS')) {
    console.log('⚠️  Frontend .env needs contract address');
    console.log('   Deploy contract first, then update REACT_APP_CONTRACT_ADDRESS');
    warnings++;
  }
} else {
  console.log('⚠️  Frontend .env file not found');
  console.log('   Run: cd frontend && cp .env.example .env');
  warnings++;
}

// Check if Hardhat is working
console.log('\n⚡ Checking Hardhat...');
try {
  const { execSync } = require('child_process');
  execSync('npx hardhat --version', { stdio: 'pipe' });
  console.log('✅ Hardhat is working');
} catch (error) {
  console.log('❌ Hardhat not working properly');
  errors++;
}

// Check documentation
console.log('\n📖 Checking documentation...');
const rootDocs = ['README.md', 'QUICKSTART.md'];
const detailedDocs = [
  'docs/ARCHITECTURE.md',
  'docs/DEPLOYMENT.md',
  'docs/PROJECT_SUMMARY.md',
  'docs/DIAGRAMS.md',
  'docs/FEATURES.md',
  'docs/CHECKLIST.md'
];

rootDocs.forEach(doc => {
  if (fs.existsSync(doc)) {
    console.log(`✅ ${doc}`);
  } else {
    console.log(`❌ ${doc} (Missing)`);
    errors++;
  }
});

console.log('📁 Detailed docs in docs/ folder:');
detailedDocs.forEach(doc => {
  if (fs.existsSync(doc)) {
    console.log(`✅ ${doc}`);
  } else {
    console.log(`⚠️  ${doc} (Missing)`);
    warnings++;
  }
});

// Summary
console.log('\n' + '═'.repeat(60));
console.log('\n📊 VERIFICATION SUMMARY\n');

if (errors === 0 && warnings === 0) {
  console.log('🎉 Perfect! Your installation is complete and ready!');
  console.log('\n✨ Next steps:');
  console.log('   1. Configure .env files');
  console.log('   2. Run tests: npm test');
  console.log('   3. Deploy contract: npm run deploy');
  console.log('   4. Start frontend: npm run frontend');
} else {
  if (errors > 0) {
    console.log(`❌ Errors found: ${errors}`);
    console.log('   Please fix the errors above before proceeding.');
  }
  if (warnings > 0) {
    console.log(`⚠️  Warnings: ${warnings}`);
    console.log('   Address the warnings for full functionality.');
  }
}

console.log('\n' + '═'.repeat(60));
console.log('\n📚 Documentation:');
console.log('   • README.md - Main project overview');
console.log('   • QUICKSTART.md - Quick start guide');
console.log('   • docs/DEPLOYMENT.md - Deployment instructions');
console.log('   • docs/ARCHITECTURE.md - System architecture');
console.log('   • docs/FEATURES.md - Complete feature list');
console.log('\n');

process.exit(errors > 0 ? 1 : 0);
