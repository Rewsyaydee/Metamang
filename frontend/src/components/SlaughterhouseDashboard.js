import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';
import { ROLES } from '../contracts/config';

function SlaughterhouseDashboard({ account }) {
  const [batchId, setBatchId] = useState('');
  const [authorityAddress, setAuthorityAddress] = useState('');
  const [slaughterBatchId, setSlaughterBatchId] = useState('');
  const [searchBatchId, setSearchBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConfirmSlaughter = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.confirmSlaughter(batchId);
      toast.success(`Slaughter confirmed for batch ${batchId}!`);
      setBatchId('');
    } catch (error) {
      console.error('Error confirming slaughter:', error);
      toast.error('Failed to confirm slaughter: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleTransferToAuthority = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.transferToAuthority(slaughterBatchId, authorityAddress);
      toast.success(`Batch ${slaughterBatchId} transferred to authority!`);
      setSlaughterBatchId('');
      setAuthorityAddress('');
    } catch (error) {
      console.error('Error transferring to authority:', error);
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

  return (
    <div className="dashboard">
      <h2>🔪 Slaughterhouse Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Confirm slaughter and transfer batches to Halal Authority for certification
      </p>

      {/* Confirm Slaughter Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Confirm Slaughter</h3>
        <form onSubmit={handleConfirmSlaughter}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              placeholder="Enter batch ID"
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Confirming...' : 'Confirm Slaughter'}
          </button>
        </form>
      </div>

      {/* Transfer to Authority Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Transfer to Halal Authority</h3>
        <form onSubmit={handleTransferToAuthority}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={slaughterBatchId}
              onChange={(e) => setSlaughterBatchId(e.target.value)}
              placeholder="Enter batch ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Authority Address</label>
            <input
              type="text"
              value={authorityAddress}
              onChange={(e) => setAuthorityAddress(e.target.value)}
              placeholder="0x..."
              required
            />
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Enter the Ethereum address of the Halal Authority
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Transferring...' : 'Transfer to Authority'}
          </button>
        </form>
      </div>

      {/* Search Batch Section */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Track Batch Status</h3>
        <form onSubmit={handleSearchBatch}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={searchBatchId}
              onChange={(e) => setSearchBatchId(e.target.value)}
              placeholder="Enter Batch ID to track"
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Searching...' : 'Search Batch'}
          </button>
        </form>

        {batchInfo && (
          <div className="batch-card">
            <h3>Batch Information</h3>
            <div className="batch-info-grid">
              <div className="info-item">
                <div className="info-label">Product Name</div>
                <div className="info-value">{batchInfo.productName}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Status</div>
                <div className="info-value">
                  <span className={`status-badge status-${batchInfo.status.toLowerCase().replace(' ', '-')}`}>
                    {batchInfo.status}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Farmer</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.farmer)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Slaughterhouse</div>
                <div className="info-value">
                  {batchInfo.slaughterhouse && batchInfo.slaughterhouse !== '0x0000000000000000000000000000000000000000' 
                    ? web3Service.formatAddress(batchInfo.slaughterhouse)
                    : <span style={{ color: '#dc3545' }}>Not confirmed yet</span>
                  }
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Current Owner</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.currentOwner)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Created At</div>
                <div className="info-value">{web3Service.formatTimestamp(batchInfo.createdAt)}</div>
              </div>
              {batchInfo.halalCertHash && (
                <div className="info-item">
                  <div className="info-label">Halal Certificate</div>
                  <div className="info-value" style={{ wordBreak: 'break-all', fontSize: '0.85rem' }}>
                    {batchInfo.halalCertHash}
                  </div>
                </div>
              )}
            </div>

            {/* QR Code */}
            <div className="qr-code-container">
              <h3>Batch QR Code</h3>
              <QRCodeSVG 
                value={JSON.stringify({
                  batchId: searchBatchId,
                  productName: batchInfo.productName,
                  farmer: batchInfo.farmer,
                  slaughterhouse: batchInfo.slaughterhouse
                })}
                size={200}
                level="H"
              />
              <p style={{ marginTop: '1rem', color: '#6c757d' }}>
                Scan to view batch details
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SlaughterhouseDashboard;
