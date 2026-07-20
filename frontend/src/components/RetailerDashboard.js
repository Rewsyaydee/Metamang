import React, { useState } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';

function RetailerDashboard({ account }) {
  const [batchId, setBatchId] = useState('');
  const [searchBatchId, setSearchBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMarkAsSold = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await web3Service.updateStatus(batchId, 4); // Sold
      toast.success(`Batch ${batchId} marked as sold!`);
      setBatchId('');
    } catch (error) {
      console.error('Error marking as sold:', error);
      toast.error('Failed to mark as sold: ' + (error.reason || error.message));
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
      <h2>🏪 Retailer Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Manage inventory and sales of Halal Wagyu products
      </p>

      {/* Mark as Sold Section */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Process Sale</h3>
        <form onSubmit={handleMarkAsSold}>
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
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Processing...' : 'Mark as Sold'}
          </button>
        </form>
      </div>

      {/* Verify Inventory Section */}
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Verify Inventory</h3>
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
            <h3>Product Information</h3>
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
                      IN YOUR INVENTORY
                    </span>
                  )}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Halal Certification</div>
                <div className="info-value">
                  {batchInfo.halalCertHash ? (
                    <div>
                      <span className="status-badge status-certified">✓ Certified</span>
                      <div style={{ 
                        marginTop: '0.5rem', 
                        fontSize: '0.85rem', 
                        wordBreak: 'break-all',
                        color: '#6c757d'
                      }}>
                        {batchInfo.halalCertHash}
                      </div>
                    </div>
                  ) : (
                    <span className="status-badge" style={{ background: '#dc3545', color: 'white' }}>
                      ✗ Not Certified
                    </span>
                  )}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Created At</div>
                <div className="info-value">{web3Service.formatTimestamp(batchInfo.createdAt)}</div>
              </div>
            </div>

            {/* Supply Chain Journey */}
            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ marginBottom: '1rem', color: '#667eea' }}>Supply Chain Journey</h4>
              <div className="batch-timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>✓ Production</h4>
                    <p>Created by: {web3Service.formatAddress(batchInfo.producer)}</p>
                    <p style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                      {web3Service.formatTimestamp(batchInfo.createdAt)}
                    </p>
                  </div>
                </div>
                {batchInfo.halalCertHash && (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>✓ Halal Certification</h4>
                      <p>Certified by authorized halal authority</p>
                      <p style={{ fontSize: '0.85rem', color: '#6c757d', wordBreak: 'break-all' }}>
                        Certificate: {batchInfo.halalCertHash.substring(0, 20)}...
                      </p>
                    </div>
                  </div>
                )}
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>✓ Distribution</h4>
                    <p>Transported to retail location</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot" style={{ 
                    background: batchInfo.status === 'Sold' ? '#28a745' : '#ffc107' 
                  }}></div>
                  <div className="timeline-content">
                    <h4>{batchInfo.status === 'Sold' ? '✓' : '○'} Retail</h4>
                    <p>
                      {batchInfo.status === 'Sold' 
                        ? 'Product sold to consumer' 
                        : 'Available for purchase'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            {batchInfo.currentOwner.toLowerCase() === account.toLowerCase() && 
             batchInfo.status !== 'Sold' && (
              <div style={{ 
                marginTop: '2rem', 
                padding: '1.5rem', 
                background: '#d4edda', 
                borderRadius: '8px',
                border: '1px solid #c3e6cb'
              }}>
                <h4 style={{ color: '#155724', marginBottom: '0.5rem' }}>Ready for Sale</h4>
                <p style={{ color: '#155724', margin: 0 }}>
                  This product is in your inventory and ready to be sold to customers. 
                  Use the "Process Sale" section above to mark it as sold when purchased.
                </p>
              </div>
            )}

            {/* QR Code Section - Only show for batches at retailer */}
            {batchInfo.status === 'At Retailer' && (
              <div style={{
                marginTop: '2rem',
                padding: '2rem',
                background: '#f8f9fa',
                borderRadius: '10px',
                border: '2px solid #667eea',
                textAlign: 'center'
              }}>
                <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>
                  📱 Customer QR Code
                </h3>
                <p style={{ color: '#6c757d', marginBottom: '1.5rem' }}>
                  Customers can scan this QR code on the product packaging to instantly verify authenticity
                </p>
                <div style={{
                  display: 'inline-block',
                  padding: '1.5rem',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  <QRCodeSVG 
                    value={`${window.location.origin}/verify?id=${batchInfo.batchId || searchBatchId}`}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <p style={{ 
                    color: '#495057', 
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    marginBottom: '0.5rem'
                  }}>
                    Verification URL:
                  </p>
                  <code style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    background: 'white',
                    borderRadius: '4px',
                    color: '#667eea',
                    fontSize: '0.85rem',
                    border: '1px solid #e0e0e0'
                  }}>
                    {window.location.origin}/verify?id={batchInfo.batchId || searchBatchId}
                  </code>
                </div>
                <p style={{ 
                  marginTop: '1.5rem', 
                  color: '#6c757d',
                  fontSize: '0.9rem',
                  fontStyle: 'italic'
                }}>
                  💡 Tip: Print this QR code and attach it to the product packaging
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RetailerDashboard;
