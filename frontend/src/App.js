import React, { useState, useEffect } from 'react';
import './App.css';
import web3Service from './services/web3Service';
import AdminDashboard from './components/AdminDashboard';
import FarmerDashboard from './components/FarmerDashboard';
import SlaughterhouseDashboard from './components/SlaughterhouseDashboard';
import AuthorityDashboard from './components/AuthorityDashboard';
import DistributorDashboard from './components/DistributorDashboard';
import RetailerDashboard from './components/RetailerDashboard';
import ConsumerView from './components/ConsumerView';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ROLES } from './contracts/config';

function App() {
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [userRoles, setUserRoles] = useState({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sepolia Chain ID
  const SEPOLIA_CHAIN_ID = 11155111;

  useEffect(() => {
    // Check if wallet is already connected
    checkConnection();

    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  useEffect(() => {
    if (account) {
      checkUserRoles();
    }
  }, [account]);

  const checkConnection = async () => {
    if (web3Service.isMetaMaskInstalled()) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          await connectWallet();
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      setAccount(accounts[0]);
    }
  };

  const handleChainChanged = (chainIdHex) => {
    const chainId = parseInt(chainIdHex, 16);
    console.log('Network changed to:', chainId);
    
    // If not on Sepolia, switch back to Sepolia
    if (chainId !== SEPOLIA_CHAIN_ID) {
      console.warn('Wrong network detected. Switching back to Sepolia...');
      toast.warning('Please use Sepolia Test Network. Switching for you...');
      // Switch to Sepolia after a short delay
      setTimeout(() => {
        web3Service.switchNetwork('sepolia').catch(err => {
          console.error('Failed to switch network:', err);
          toast.error('Please manually switch to Sepolia Test Network');
        });
      }, 500);
    } else {
      setChainId(chainId);
      console.log('✓ On correct network: Sepolia');
    }
  };

  const connectWallet = async () => {
    try {
      setLoading(true);
      const { account, chainId } = await web3Service.connectWallet();
      setAccount(account);
      setChainId(chainId);
      
      // If not on Sepolia, switch to it
      if (chainId !== SEPOLIA_CHAIN_ID) {
        console.log('User connected but on wrong network. Switching to Sepolia...');
        toast.info('Switching to Sepolia Test Network...');
        try {
          await web3Service.switchNetwork('sepolia');
          toast.success('Switched to Sepolia Test Network!');
        } catch (switchError) {
          console.error('Failed to switch network:', switchError);
          toast.error('Please manually switch to Sepolia Test Network in MetaMask');
        }
      } else {
        toast.success('Wallet connected successfully!');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      toast.error('Failed to connect wallet: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    web3Service.disconnectWallet();
    setAccount(null);
    setChainId(null);
    setSelectedRole(null);
    setUserRoles({});
    toast.info('Wallet disconnected');
  };

  const switchToSepolia = async () => {
    try {
      setLoading(true);
      await web3Service.switchNetwork('sepolia');
      toast.success('Switched to Sepolia Test Network!');
    } catch (error) {
      console.error('Failed to switch network:', error);
      toast.error('Failed to switch network: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const checkUserRoles = async () => {
    try {
      const roles = {
        farmer: await web3Service.hasRole(account, ROLES.FARMER),
        slaughterhouse: await web3Service.hasRole(account, ROLES.SLAUGHTERHOUSE),
        authority: await web3Service.hasRole(account, ROLES.AUTHORITY),
        distributor: await web3Service.hasRole(account, ROLES.DISTRIBUTOR),
        retailer: await web3Service.hasRole(account, ROLES.RETAILER)
      };
      setUserRoles(roles);
      
      // Check if user is admin/owner
      const ownerStatus = await web3Service.isOwner(account);
      setIsAdmin(ownerStatus);
      if (ownerStatus) {
        console.log('Admin/Owner detected');
      }
    } catch (error) {
      console.error('Error checking roles:', error);
    }
  };

  const switchNetwork = async () => {
    try {
      await web3Service.switchNetwork('sepolia');
      toast.success('Switched to Sepolia network');
    } catch (error) {
      toast.error('Failed to switch network: ' + error.message);
    }
  };

  const renderDashboard = () => {
    if (!selectedRole) {
      return (
        <div className="role-selector">
          <h2>Select Your Role</h2>
          <p style={{ marginBottom: '1.5rem', color: '#6c757d' }}>
            Choose your role to access the appropriate dashboard
          </p>
          <div className="role-buttons">
            {isAdmin && (
              <button
                className="role-button"
                onClick={() => setSelectedRole('admin')}
                style={{ borderColor: '#ffc107', background: 'linear-gradient(135deg, #fff3cd 0%, #fffbeb 100%)' }}
              >
                👑 Admin
                <div style={{fontSize: '0.75rem', color: '#856404'}}>Manage Roles</div>
              </button>
            )}
            <button
              className="role-button"
              onClick={() => setSelectedRole('farmer')}
              disabled={!userRoles.farmer}
              title={!userRoles.farmer ? 'You do not have Farmer role' : ''}
            >
              🚜 Farmer
              {!userRoles.farmer && <div style={{fontSize: '0.75rem', color: '#dc3545'}}>No Access</div>}
            </button>
            <button
              className="role-button"
              onClick={() => setSelectedRole('slaughterhouse')}
              disabled={!userRoles.slaughterhouse}
              title={!userRoles.slaughterhouse ? 'You do not have Slaughterhouse role' : ''}
            >
              🔪 Slaughterhouse
              {!userRoles.slaughterhouse && <div style={{fontSize: '0.75rem', color: '#dc3545'}}>No Access</div>}
            </button>
            <button
              className="role-button"
              onClick={() => setSelectedRole('authority')}
              disabled={!userRoles.authority}
              title={!userRoles.authority ? 'You do not have Authority role' : ''}
            >
              ✅ Halal Authority
              {!userRoles.authority && <div style={{fontSize: '0.75rem', color: '#dc3545'}}>No Access</div>}
            </button>
            <button
              className="role-button"
              onClick={() => setSelectedRole('distributor')}
              disabled={!userRoles.distributor}
              title={!userRoles.distributor ? 'You do not have Distributor role' : ''}
            >
              🚚 Distributor
              {!userRoles.distributor && <div style={{fontSize: '0.75rem', color: '#dc3545'}}>No Access</div>}
            </button>
            <button
              className="role-button"
              onClick={() => setSelectedRole('retailer')}
              disabled={!userRoles.retailer}
              title={!userRoles.retailer ? 'You do not have Retailer role' : ''}
            >
              🏪 Retailer
              {!userRoles.retailer && <div style={{fontSize: '0.75rem', color: '#dc3545'}}>No Access</div>}
            </button>
            <button
              className="role-button"
              onClick={() => setSelectedRole('consumer')}
            >
              👤 Consumer
              <div style={{fontSize: '0.75rem', color: '#28a745'}}>Track Products</div>
            </button>
          </div>
        </div>
      );
    }

    switch (selectedRole) {
      case 'admin':
        return <AdminDashboard account={account} />;
      case 'farmer':
        return <FarmerDashboard account={account} />;
      case 'slaughterhouse':
        return <SlaughterhouseDashboard account={account} />;
      case 'authority':
        return <AuthorityDashboard account={account} />;
      case 'distributor':
        return <DistributorDashboard account={account} />;
      case 'retailer':
        return <RetailerDashboard account={account} />;
      case 'consumer':
        return <ConsumerView account={account} />;
      default:
        return null;
    }
  };

  const getNetworkName = () => {
    const networks = {
      1: 'Ethereum Mainnet',
      11155111: 'Sepolia Testnet',
      31337: 'Hardhat Local'
    };
    return networks[chainId] || `Chain ID: ${chainId}`;
  };

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <h1>🥩 Halal Wagyu Supply Chain</h1>
          <div className="wallet-info">
            {account ? (
              <>
                <div className="network-badge" style={{
                  background: chainId === SEPOLIA_CHAIN_ID ? '#28a745' : '#dc3545',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  {chainId === SEPOLIA_CHAIN_ID ? '✓ ' : '⚠ '}{getNetworkName()}
                </div>
                {chainId !== SEPOLIA_CHAIN_ID && (
                  <button 
                    className="connect-button" 
                    onClick={switchToSepolia}
                    disabled={loading}
                    style={{ background: '#dc3545', marginLeft: '0.5rem' }}
                  >
                    {loading ? 'Switching...' : 'Switch to Sepolia'}
                  </button>
                )}
                <div className="address-display">
                  {web3Service.formatAddress(account)}
                </div>
                <button className="disconnect-button" onClick={disconnectWallet}>
                  Disconnect
                </button>
              </>
            ) : (
              <button className="connect-button" onClick={connectWallet} disabled={loading}>
                {loading ? 'Connecting...' : 'Connect MetaMask'}
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container">
        {!account ? (
          <div className="dashboard">
            <h2>Welcome to Halal Wagyu Supply Chain</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginTop: '1rem' }}>
              This decentralized application (dApp) enables transparent tracking of Halal Premium 
              Frozen Wagyu Beef through the entire supply chain - from production to retail.
            </p>
            <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
              <h3 style={{ marginBottom: '1rem' }}>Features:</h3>
              <ul style={{ lineHeight: '2', fontSize: '1rem' }}>
                <li>👑 Admin: Manage roles and grant permissions to users</li>
                <li>🚜 Farmer: Create and initiate new beef batches</li>
                <li>🔪 Slaughterhouse: Confirm slaughter and transfer to authority</li>
                <li>✅ Halal Authority: Issue and verify halal certificates</li>
                <li>🚚 Distributor: Manage logistics and transportation</li>
                <li>🏪 Retailer: Receive and sell products</li>
                <li>👤 Consumer: Track product journey and verify authenticity</li>
              </ul>
            </div>
            {chainId && chainId !== 11155111 && (
              <div className="message error" style={{ marginTop: '2rem' }}>
                <strong>Wrong Network!</strong> Please switch to Sepolia testnet.
                <button 
                  onClick={switchNetwork}
                  style={{ 
                    marginLeft: '1rem', 
                    padding: '0.5rem 1rem', 
                    background: '#667eea', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '6px', 
                    cursor: 'pointer' 
                  }}
                >
                  Switch Network
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            {selectedRole && (
              <button 
                onClick={() => setSelectedRole(null)}
                style={{
                  marginBottom: '1rem',
                  padding: '0.75rem 1.5rem',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                ← Back to Role Selection
              </button>
            )}
            {renderDashboard()}
          </>
        )}
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
