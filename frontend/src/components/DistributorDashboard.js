import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';

function DistributorDashboard({ account }) {
  const [batchId, setBatchId] = useState('');
  const [status, setStatus] = useState('2'); // InTransit
  const [transferBatchId, setTransferBatchId] = useState('');
  const [transferAddress, setTransferAddress] = useState('');
  const [searchBatchId, setSearchBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.updateStatus(batchId, parseInt(status));
      toast.success(`Batch ${batchId} status updated!`);
      setBatchId('');
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleTransferBatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.transferBatch(transferBatchId, transferAddress);
      toast.success(`Batch ${transferBatchId} transferred to retailer!`);
      setTransferBatchId('');
      setTransferAddress('');
    } catch (error) {
      console.error('Error transferring batch:', error);
      toast.error('Failed to transfer batch: ' + (error.reason || error.message));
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
      <h2>🚚 Distributor Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Manage logistics and transportation of beef batches
      </p>

      {/* Update Status Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Update Batch Status</h3>
        <form onSubmit={handleUpdateStatus}>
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
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="2">In Transit</option>
              <option value="3">At Retailer</option>
            </select>
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Update status as the batch moves through the supply chain
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Updating...' : 'Update Status'}
          </button>
        </form>
      </div>

      {/* Transfer to Retailer Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Transfer to Retailer</h3>
        <form onSubmit={handleTransferBatch}>
          <div className="form-group">
            <label>Batch ID</label>
            <input
              type="text"
              value={transferBatchId}
              onChange={(e) => setTransferBatchId(e.target.value)}
              placeholder="Batch ID to transfer"
              required
            />
          </div>
          <div className="form-group">
            <label>Retailer Address</label>
            <input
              type="text"
              value={transferAddress}
              onChange={(e) => setTransferAddress(e.target.value)}
              placeholder="0x..."
              required
            />
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Enter the Ethereum address of the retailer
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Transferring...' : 'Transfer to Retailer'}
          </button>
        </form>
      </div>

      {/* Track Shipment Section */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Track Shipment</h3>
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
            {loading ? 'Searching...' : 'Track Batch'}
          </button>
        </form>

        {batchInfo && (
          <div className="batch-card">
            <h3>Shipment Information</h3>
            <div className="batch-info-grid">
              <div className="info-item">
                <div className="info-label">Product Name</div>
                <div className="info-value">{batchInfo.productName}</div>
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
                <div className="info-label">Producer</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.producer)}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Current Owner</div>
                <div className="info-value">
                  {web3Service.formatAddress(batchInfo.currentOwner)}
                  {batchInfo.currentOwner.toLowerCase() === account.toLowerCase() && (
                    <span style={{ 
                      marginLeft: '0.5rem', 
                      padding: '0.25rem 0.5rem', 
                      background: '#28a745', 
                      color: 'white', 
                      borderRadius: '4px', 
                      fontSize: '0.75rem' 
                    }}>
                      YOU
                    </span>
                  )}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Halal Certified</div>
                <div className="info-value">
                  {batchInfo.halalCertHash ? (
                    <span className="status-badge status-certified">✓ Yes</span>
                  ) : (
                    <span className="status-badge" style={{ background: '#ffc107', color: '#000' }}>
                      ⚠ No
                    </span>
                  )}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Created At</div>
                <div className="info-value">{web3Service.formatTimestamp(batchInfo.createdAt)}</div>
              </div>
            </div>

            {/* Shipment Timeline */}
            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#667eea' }}>Shipment Timeline</h4>
              <div className="batch-timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>✓ Produced</h4>
                    <p>Batch created by producer</p>
                  </div>
                </div>
                {batchInfo.halalCertHash && (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>✓ Halal Certified</h4>
                      <p>Certificate issued by authority</p>
                    </div>
                  </div>
                )}
                {(batchInfo.status === 'In Transit' || batchInfo.status === 'At Retailer' || batchInfo.status === 'Sold') && (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>✓ In Transit</h4>
                      <p>Being transported to retailer</p>
                    </div>
                  </div>
                )}
                {(batchInfo.status === 'At Retailer' || batchInfo.status === 'Sold') && (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>✓ At Retailer</h4>
                      <p>Received by retailer</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DistributorDashboard;
