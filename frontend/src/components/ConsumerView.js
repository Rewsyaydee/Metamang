import React, { useState, useEffect } from 'react';
import web3Service from '../services/web3Service';
import { toast } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';

function ConsumerView() {
  const [batchId, setBatchId] = useState('');
  const [batchInfo, setBatchInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check for URL parameters on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const verifyId = urlParams.get('id');
    
    if (verifyId) {
      setBatchId(verifyId);
      // Automatically fetch batch information
      fetchBatchInfo(verifyId);
    }
  }, []);

  const fetchBatchInfo = async (id) => {
    setLoading(true);
    try {
      const batch = await web3Service.getBatch(id);
      setBatchInfo(batch);
      toast.success('Product information retrieved!');
    } catch (error) {
      console.error('Error fetching batch:', error);
      toast.error('Product not found or error occurred');
      setBatchInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchBatch = async (e) => {
    e.preventDefault();
    fetchBatchInfo(batchId);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Produced': '#ffc107',
      'Certified Halal': '#28a745',
      'In Transit': '#17a2b8',
      'At Retailer': '#6f42c1',
      'Sold': '#6c757d'
    };
    return colors[status] || '#6c757d';
  };

  return (
    <div className="dashboard consumer-view">
      <h2>👤 Consumer - Product Tracking</h2>
      <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
        Track the journey of your Halal Wagyu Beef from farm to table
      </p>

      <div className="search-container">
        <form onSubmit={handleSearchBatch}>
          <div className="form-group">
            <label>Enter Product Batch ID or Scan QR Code</label>
            <input
              type="text"
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              placeholder="e.g., BATCH-WAGYU-2026-001"
              required
              style={{ fontSize: '1.1rem' }}
            />
            <small style={{ color: '#6c757d', display: 'block', marginTop: '0.5rem' }}>
              Find the batch ID on the product packaging or scan the QR code
            </small>
          </div>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Track Product'}
          </button>
        </form>
      </div>

      {batchInfo && (
        <div className="batch-card">
          {/* Main Product Info */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>
              {batchInfo.productName}
            </h2>
            <div style={{ 
              display: 'inline-block', 
              padding: '1rem 2rem', 
              background: getStatusColor(batchInfo.status),
              color: 'white',
              borderRadius: '10px',
              fontSize: '1.2rem',
              fontWeight: '600'
            }}>
              {batchInfo.status}
            </div>
          </div>

          {/* Halal Certification Status */}
          <div style={{
            padding: '2rem',
            background: batchInfo.halalCertHash ? '#d4edda' : '#fff3cd',
            borderRadius: '10px',
            marginBottom: '2rem',
            border: `2px solid ${batchInfo.halalCertHash ? '#c3e6cb' : '#ffeaa7'}`
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                {batchInfo.halalCertHash ? '✓' : '⚠'}
              </div>
              <h3 style={{ 
                color: batchInfo.halalCertHash ? '#155724' : '#856404',
                marginBottom: '0.5rem' 
              }}>
                {batchInfo.halalCertHash ? 'Halal Certified' : 'Certification Pending'}
              </h3>
              <p style={{ 
                color: batchInfo.halalCertHash ? '#155724' : '#856404',
                margin: 0 
              }}>
                {batchInfo.halalCertHash 
                  ? 'This product has been certified Halal by an authorized authority'
                  : 'This product is awaiting halal certification'}
              </p>
              {batchInfo.halalCertHash && (
                <div style={{ marginTop: '1rem' }}>
                  <small style={{ 
                    color: '#155724', 
                    display: 'block',
                    wordBreak: 'break-all',
                    fontFamily: 'monospace',
                    fontSize: '0.85rem'
                  }}>
                    Certificate Hash: {batchInfo.halalCertHash}
                  </small>
                  <a 
                    href={`https://ipfs.io/ipfs/${batchInfo.halalCertHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      marginTop: '0.5rem',
                      color: '#155724',
                      fontWeight: '600',
                      textDecoration: 'none'
                    }}
                  >
                    View Certificate Document →
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="batch-info-grid" style={{ marginBottom: '2rem' }}>
            <div className="info-item">
              <div className="info-label">Batch ID</div>
              <div className="info-value" style={{ fontWeight: '600' }}>{batchId}</div>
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
              <div className="info-label">Production Date</div>
              <div className="info-value">{web3Service.formatTimestamp(batchInfo.createdAt)}</div>
            </div>
          </div>

          {/* Supply Chain Timeline */}
          <div>
            <h3 style={{ marginBottom: '1.5rem', color: '#667eea', textAlign: 'center' }}>
              🛤️ Product Journey
            </h3>
            <div className="batch-timeline">
              <div className="timeline-item">
                <div className="timeline-dot" style={{ background: '#28a745' }}></div>
                <div className="timeline-content">
                  <h4>✓ Production</h4>
                  <p><strong>Produced by certified farm</strong></p>
                  <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                    Producer: {web3Service.formatAddress(batchInfo.producer)}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                    {web3Service.formatTimestamp(batchInfo.createdAt)}
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot" style={{ 
                  background: batchInfo.halalCertHash ? '#28a745' : '#ffc107' 
                }}></div>
                <div className="timeline-content">
                  <h4>{batchInfo.halalCertHash ? '✓' : '○'} Halal Certification</h4>
                  <p>
                    {batchInfo.halalCertHash 
                      ? <strong>Certified by authorized halal authority</strong>
                      : 'Awaiting certification'}
                  </p>
                  {batchInfo.halalCertHash && (
                    <p style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                      Certificate issued and verified on blockchain
                    </p>
                  )}
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot" style={{ 
                  background: ['In Transit', 'At Retailer', 'Sold'].includes(batchInfo.status) 
                    ? '#28a745' : '#e0e0e0'
                }}></div>
                <div className="timeline-content">
                  <h4>
                    {['In Transit', 'At Retailer', 'Sold'].includes(batchInfo.status) ? '✓' : '○'} 
                    {' '}Distribution
                  </h4>
                  <p>
                    {['In Transit', 'At Retailer', 'Sold'].includes(batchInfo.status)
                      ? <strong>Transported under controlled conditions</strong>
                      : 'Awaiting shipment'}
                  </p>
                  {batchInfo.status === 'In Transit' && (
                    <p style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                      Currently in transit to retailer
                    </p>
                  )}
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot" style={{ 
                  background: ['At Retailer', 'Sold'].includes(batchInfo.status) 
                    ? '#28a745' : '#e0e0e0'
                }}></div>
                <div className="timeline-content">
                  <h4>
                    {['At Retailer', 'Sold'].includes(batchInfo.status) ? '✓' : '○'} 
                    {' '}Retail
                  </h4>
                  <p>
                    {['At Retailer', 'Sold'].includes(batchInfo.status)
                      ? <strong>Arrived at retail store</strong>
                      : 'Not yet at retail'}
                  </p>
                  {batchInfo.status === 'At Retailer' && (
                    <p style={{ fontSize: '0.85rem', color: '#6c757d' }}>
                      Available for purchase
                    </p>
                  )}
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot" style={{ 
                  background: batchInfo.status === 'Sold' ? '#28a745' : '#e0e0e0'
                }}></div>
                <div className="timeline-content">
                  <h4>
                    {batchInfo.status === 'Sold' ? '✓' : '○'} Purchase
                  </h4>
                  <p>
                    {batchInfo.status === 'Sold'
                      ? <strong>Product sold to customer</strong>
                      : 'Not yet purchased'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="qr-code-container" style={{ 
            marginTop: '2rem',
            padding: '2rem',
            background: '#f8f9fa',
            borderRadius: '10px',
            textAlign: 'center',
            border: '2px solid #667eea'
          }}>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>
              📱 Share Product Verification
            </h3>
            <p style={{ color: '#6c757d', marginBottom: '1.5rem' }}>
              Share this QR code with others to verify product authenticity
            </p>
            <div style={{
              display: 'inline-block',
              padding: '1.5rem',
              background: 'white',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <QRCodeSVG 
                value={`${window.location.origin}/verify?id=${batchId}`}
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
                Verification Link:
              </p>
              <code style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                background: 'white',
                borderRadius: '4px',
                color: '#667eea',
                fontSize: '0.85rem',
                border: '1px solid #e0e0e0',
                wordBreak: 'break-all',
                maxWidth: '100%'
              }}>
                {window.location.origin}/verify?id={batchId}
              </code>
            </div>
            <p style={{ 
              marginTop: '1rem', 
              color: '#6c757d',
              fontSize: '0.9rem'
            }}>
              Scan or share to verify blockchain authenticity
            </p>
          </div>

          {/* Blockchain Verification */}
          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: '#e7f3ff',
            borderRadius: '8px',
            borderLeft: '4px solid #007bff'
          }}>
            <h4 style={{ color: '#007bff', marginBottom: '0.5rem' }}>
              🔒 Blockchain Verified
            </h4>
            <p style={{ color: '#495057', lineHeight: '1.6', margin: 0 }}>
              All information displayed here is stored on the Ethereum blockchain and cannot be 
              tampered with. This ensures complete transparency and authenticity of your product's 
              journey from farm to table.
            </p>
          </div>
        </div>
      )}

      {!batchInfo && !loading && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: 'white',
          borderRadius: '12px',
          marginTop: '2rem'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
            Track Your Halal Wagyu Product
          </h3>
          <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
            Enter the batch ID from your product packaging to view its complete journey
          </p>
        </div>
      )}
    </div>
  );
}

export default ConsumerView;
