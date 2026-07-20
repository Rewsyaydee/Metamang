import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';

function AuthorityDashboard({ account }) {
  const [batchId, setBatchId] = useState('');
  const [certHash, setCertHash] = useState('');
  const [distributorBatchId, setDistributorBatchId] = useState('');
  const [distributorAddress, setDistributorAddress] = useState('');
  const [searchBatchId, setSearchBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCertify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.setHalalCertificate(batchId, certHash);
      toast.success(`Batch ${batchId} certified as Halal!`);
      setBatchId('');
      setCertHash('');
    } catch (error) {
      console.error('Error certifying batch:', error);
      toast.error('Failed to certify batch: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleTransferToDistributor = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.transferToDistributor(distributorBatchId, distributorAddress);
      toast.success(`Batch ${distributorBatchId} transferred to distributor!`);
      setDistributorBatchId('');
      setDistributorAddress('');
    } catch (error) {
      console.error('Error transferring to distributor:', error);
      toast.error('Failed to transfer: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSearchBatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const batch = await web3Service.getBatch(searchBatchId);
      setBatchInfo(batch);
      toast.success('Batch information retrieved!');
    } catch (error) {
      console.error('Error fetching batch:', error);
      toast.error('Batch not found or error occurred');
      setBatchInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const generateSampleHash = () => {
    // Generate a sample IPFS-like hash
    const hash = 'Qm' + Math.random().toString(36).substring(2, 15) + 
                  Math.random().toString(36).substring(2, 15).toUpperCase();
    setCertHash(hash);
  };

  return (
    <div className="dashboard">
      <h2>✅ Halal Authority Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Issue and manage halal certificates for beef batches
      </p>

      {/* Certificate Issuance Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Issue Halal Certificate</h3>
        <form onSubmit={handleCertify}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              placeholder="e.g., BATCH-WAGYU-2026-001"
              required
            />
          </div>
          <div className="form-group">
            <label>Certificate Hash (IPFS)</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={certHash}
                onChange={(e) => setCertHash(e.target.value)}
                placeholder="e.g., QmT5NvUtoM5nWFfrQdVrFtvGfKFmG7AHE8P34isapyhCxX"
                required
                style={{ flex: 1 }}
              />
              <button
                type="button"
                onClick={generateSampleHash}
                style={{
                  padding: '0.875rem 1.5rem',
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Generate Sample
              </button>
            </div>
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Upload the certificate to IPFS and paste the hash here
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Certifying...' : 'Issue Certificate'}
          </button>
        </form>
      </div>

      {/* Transfer to Distributor Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Transfer to Distributor</h3>
        <form onSubmit={handleTransferToDistributor}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={distributorBatchId}
              onChange={(e) => setDistributorBatchId(e.target.value)}
              placeholder="Enter batch ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Distributor Address</label>
            <input
              type="text"
              value={distributorAddress}
              onChange={(e) => setDistributorAddress(e.target.value)}
              placeholder="0x..."
              required
            />
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Enter the Ethereum address of the Distributor
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Transferring...' : 'Transfer to Distributor'}
          </button>
        </form>
      </div>

      {/* Verification Section */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Verify Batch Status</h3>
        <form onSubmit={handleSearchBatch}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={searchBatchId}
              onChange={(e) => setSearchBatchId(e.target.value)}
              placeholder="Enter Batch ID to verify"
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Searching...' : 'Verify Batch'}
          </button>
        </form>

        {batchInfo && (
          <div className="batch-card">
            <h3>Batch Verification</h3>
            <div className="batch-info-grid">
              <div className="info-item">
                <div className="info-label">Product Name</div>
                <div className="info-value">{batchInfo.productName}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Certification Status</div>
                <div className="info-value">
                  {batchInfo.halalCertHash ? (
                    <span className="status-badge status-certified">✓ Certified</span>
                  ) : (
                    <span className="status-badge" style={{ background: '#ffc107', color: '#000' }}>
                      ⚠ Not Certified
                    </span>
                  )}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Farmer</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.farmer)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Slaughterhouse</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.slaughterhouse)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Current Status</div>
                <div className="info-value">
                  <span className={`status-badge status-${batchInfo.status.toLowerCase().replace(' ', '-')}`}>
                    {batchInfo.status}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Created At</div>
                <div className="info-value">{web3Service.formatTimestamp(batchInfo.createdAt)}</div>
              </div>
              {batchInfo.halalCertHash && (
                <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                  <div className="info-label">Certificate Hash (IPFS)</div>
                  <div className="info-value" style={{ 
                    wordBreak: 'break-all', 
                    fontSize: '0.9rem',
                    padding: '0.75rem',
                    background: '#f8f9fa',
                    borderRadius: '6px',
                    fontFamily: 'monospace'
                  }}>
                    {batchInfo.halalCertHash}
                  </div>
                  <a 
                    href={`https://ipfs.io/ipfs/${batchInfo.halalCertHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      marginTop: '0.5rem',
                      color: '#667eea',
                      textDecoration: 'none',
                      fontWeight: '600'
                    }}
                  >
                    View Certificate on IPFS →
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthorityDashboard;
