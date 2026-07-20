import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';

function ProducerDashboard({ account }) {
  const [batchId, setBatchId] = useState('');
  const [productName, setProductName] = useState('');
  const [transferBatchId, setTransferBatchId] = useState('');
  const [transferAddress, setTransferAddress] = useState('');
  const [searchBatchId, setSearchBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.createBatch(batchId, productName);
      toast.success(`Batch ${batchId} created successfully!`);
      setBatchId('');
      setProductName('');
    } catch (error) {
      console.error('Error creating batch:', error);
      toast.error('Failed to create batch: ' + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleTransferBatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.transferBatch(transferBatchId, transferAddress);
      toast.success(`Batch ${transferBatchId} transferred successfully!`);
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
      <h2>🏭 Producer Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Create new beef batches and manage your production
      </p>

      {/* Create Batch Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Create New Batch</h3>
        <form onSubmit={handleCreateBatch}>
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
            <label>Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Premium Halal Wagyu Beef A5"
              required
            />
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Creating...' : 'Create Batch'}
          </button>
        </form>
      </div>

      {/* Transfer Batch Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Transfer Batch Ownership</h3>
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
            <label>Recipient Address</label>
            <input
              type="text"
              value={transferAddress}
              onChange={(e) => setTransferAddress(e.target.value)}
              placeholder="0x..."
              required
            />
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Enter the Ethereum address of the distributor or next stakeholder
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Transferring...' : 'Transfer Batch'}
          </button>
        </form>
      </div>

      {/* Search Batch Section */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Track Your Batch</h3>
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
                <div className="info-label">Producer</div>
                <div className="info-value">{web3Service.formatAddress(batchInfo.producer)}</div>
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
                  producer: batchInfo.producer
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

export default ProducerDashboard;
