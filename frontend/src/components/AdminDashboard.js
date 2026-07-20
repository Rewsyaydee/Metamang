import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';
import { ROLES } from '../contracts/config';

function AdminDashboard({ account }) {
  const [grantAddress, setGrantAddress] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [checkAddress, setCheckAddress] = useState('');
  const [addressRoles, setAddressRoles] = useState(null);
  const [loading, setLoading] = useState(false);

  const roleOptions = [
    { value: 'PRODUCER', label: '🏭 Producer', description: 'Create and manage batches' },
    { value: 'AUTHORITY', label: '✅ Halal Authority', description: 'Issue halal certificates' },
    { value: 'DISTRIBUTOR', label: '🚚 Distributor', description: 'Manage distribution' },
    { value: 'RETAILER', label: '🏪 Retailer', description: 'Sell to consumers' }
  ];

  const handleGrantRole = async (e) => {
    e.preventDefault();
    
    if (!grantAddress || !selectedRole) {
      toast.error('Please fill in all fields');
      return;
    }

    // Validate Ethereum address
    if (!/^0x[a-fA-F0-9]{40}$/.test(grantAddress)) {
      toast.error('Invalid Ethereum address');
      return;
    }

    setLoading(true);
    try {
      await web3Service.grantRole(grantAddress, ROLES[selectedRole]);
      toast.success(`${selectedRole} role granted to ${grantAddress.substring(0, 6)}...${grantAddress.substring(38)}`);
      setGrantAddress('');
      setSelectedRole('');
    } catch (error) {
      console.error('Error granting role:', error);
      toast.error('Failed to grant role: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleCheckRoles = async (e) => {
    e.preventDefault();
    
    if (!checkAddress) {
      toast.error('Please enter an address');
      return;
    }

    // Validate Ethereum address
    if (!/^0x[a-fA-F0-9]{40}$/.test(checkAddress)) {
      toast.error('Invalid Ethereum address');
      return;
    }

    setLoading(true);
    try {
      const roles = {
        producer: await web3Service.hasRole(checkAddress, ROLES.PRODUCER),
        authority: await web3Service.hasRole(checkAddress, ROLES.AUTHORITY),
        distributor: await web3Service.hasRole(checkAddress, ROLES.DISTRIBUTOR),
        retailer: await web3Service.hasRole(checkAddress, ROLES.RETAILER)
      };
      setAddressRoles(roles);
      toast.success('Roles retrieved successfully');
    } catch (error) {
      console.error('Error checking roles:', error);
      toast.error('Failed to check roles: ' + (error.reason || error.message));
      setAddressRoles(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>👑 Admin Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Manage roles and permissions for the supply chain network
      </p>

      {/* Grant Role Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Grant Role to Address</h3>
        <form onSubmit={handleGrantRole}>
          <div className="form-group">
            <label>Ethereum Address</label>
            <input
              type="text"
              value={grantAddress}
              onChange={(e) => setGrantAddress(e.target.value)}
              placeholder="0x..."
              required
            />
            <small style={{ color: '#6c757d', marginTop: '0.25rem', display: 'block' }}>
              Enter the wallet address to grant role access
            </small>
          </div>

          <div className="form-group">
            <label>Select Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e0e7ff',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="">-- Choose a role --</option>
              {roleOptions.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label} - {role.description}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Granting Role...' : 'Grant Role (Requires Gas)'}
          </button>
        </form>

        {/* Role Descriptions */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          backgroundColor: '#f8f9ff',
          borderRadius: '8px',
          border: '1px solid #e0e7ff'
        }}>
          <h4 style={{ marginBottom: '0.75rem', color: '#667eea' }}>Role Permissions:</h4>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#6c757d', lineHeight: '1.8' }}>
            <li><strong>Producer:</strong> Create batches, transfer ownership to authority/distributor</li>
            <li><strong>Halal Authority:</strong> Issue and verify halal certificates</li>
            <li><strong>Distributor:</strong> Update batch status, transfer to retailers</li>
            <li><strong>Retailer:</strong> Mark batches as sold to consumers</li>
          </ul>
        </div>
      </div>

      {/* Check Address Roles Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Check Address Roles</h3>
        <form onSubmit={handleCheckRoles}>
          <div className="form-group">
            <label>Ethereum Address</label>
            <input
              type="text"
              value={checkAddress}
              onChange={(e) => setCheckAddress(e.target.value)}
              placeholder="0x..."
              required
            />
          </div>
          <button 
            type="submit" 
            className="submit-button" 
            disabled={loading}
            style={{ backgroundColor: '#28a745' }}
          >
            {loading ? 'Checking...' : 'Check Roles'}
          </button>
        </form>

        {addressRoles && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1.5rem',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '2px solid #e0e7ff'
          }}>
            <h4 style={{ marginBottom: '1rem', color: '#667eea' }}>
              Roles for {checkAddress.substring(0, 6)}...{checkAddress.substring(38)}
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{
                padding: '1rem',
                backgroundColor: addressRoles.producer ? '#d4edda' : '#f8d7da',
                borderRadius: '8px',
                border: `2px solid ${addressRoles.producer ? '#28a745' : '#dc3545'}`
              }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏭</div>
                <div style={{ fontWeight: 'bold', color: '#333' }}>Producer</div>
                <div style={{ fontSize: '0.875rem', color: addressRoles.producer ? '#155724' : '#721c24' }}>
                  {addressRoles.producer ? '✓ Granted' : '✗ Not Granted'}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                backgroundColor: addressRoles.authority ? '#d4edda' : '#f8d7da',
                borderRadius: '8px',
                border: `2px solid ${addressRoles.authority ? '#28a745' : '#dc3545'}`
              }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✅</div>
                <div style={{ fontWeight: 'bold', color: '#333' }}>Authority</div>
                <div style={{ fontSize: '0.875rem', color: addressRoles.authority ? '#155724' : '#721c24' }}>
                  {addressRoles.authority ? '✓ Granted' : '✗ Not Granted'}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                backgroundColor: addressRoles.distributor ? '#d4edda' : '#f8d7da',
                borderRadius: '8px',
                border: `2px solid ${addressRoles.distributor ? '#28a745' : '#dc3545'}`
              }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🚚</div>
                <div style={{ fontWeight: 'bold', color: '#333' }}>Distributor</div>
                <div style={{ fontSize: '0.875rem', color: addressRoles.distributor ? '#155724' : '#721c24' }}>
                  {addressRoles.distributor ? '✓ Granted' : '✗ Not Granted'}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                backgroundColor: addressRoles.retailer ? '#d4edda' : '#f8d7da',
                borderRadius: '8px',
                border: `2px solid ${addressRoles.retailer ? '#28a745' : '#dc3545'}`
              }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🏪</div>
                <div style={{ fontWeight: 'bold', color: '#333' }}>Retailer</div>
                <div style={{ fontSize: '0.875rem', color: addressRoles.retailer ? '#155724' : '#721c24' }}>
                  {addressRoles.retailer ? '✓ Granted' : '✗ Not Granted'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Admin Info */}
      <div style={{
        padding: '1.5rem',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        border: '2px solid #ffc107',
        marginTop: '2rem'
      }}>
        <h4 style={{ marginBottom: '0.75rem', color: '#856404' }}>⚠️ Admin Privileges</h4>
        <p style={{ margin: 0, color: '#856404', lineHeight: '1.6' }}>
          You are logged in as the contract owner/admin. Only grant roles to trusted addresses. 
          Each role grant requires gas fees paid through MetaMask. Ensure addresses are correct before granting roles.
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;
