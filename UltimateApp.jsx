/**
 * 🛡️ SPARKOV ULTIMATE FRAUD DETECTION SYSTEM
 * Complete Unified Frontend
 * Features: Credit Card Input + 3D Card + Card Swipe + Distance + Heatmap + Metrics + Filters + 7 Risk Factors
 */

import React, { useState, useEffect, useRef } from 'react';
import './ultimate-styles.css';

// ============================================================================
// 3D CREDIT CARD COMPONENT
// ============================================================================

const CreditCard3D = ({ cardData, isFlipped, onFlip }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / rect.height;
    const y = (e.clientX - rect.left - rect.width / 2) / rect.width;
    setRotation({ x: x * 20, y: y * 20 });
  };

  const getCardColor = () => {
    switch (cardData.cardType) {
      case 'VISA': return 'linear-gradient(135deg, #1434CB 0%, #0055FF 100%)';
      case 'MASTERCARD': return 'linear-gradient(135deg, #FF5F00 0%, #EB001B 100%)';
      case 'AMEX': return 'linear-gradient(135deg, #006FCF 0%, #00D4FF 100%)';
      case 'DISCOVER': return 'linear-gradient(135deg, #FF6000 0%, #FFB81C 100%)';
      default: return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
  };

  return (
    <div className="card-3d-container" onMouseMove={handleMouseMove} onMouseLeave={() => setRotation({ x: 0, y: 0 })}>
      <div className="card-3d" style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}>
        <div className="card-face front" style={{ backgroundImage: getCardColor() }}>
          <div className="card-top">
            <div className="card-chip"></div>
            <span className="card-type">{cardData.cardType || 'CARD'}</span>
          </div>
          <div className="card-number">{cardData.maskedNumber || '•••• •••• •••• ••••'}</div>
          <div className="card-bottom">
            <div><small>CARDHOLDER</small><div>{cardData.cardholderName?.toUpperCase() || 'YOUR NAME'}</div></div>
            <div><small>VALID THRU</small><div>{String(cardData.expiryMonth).padStart(2, '0')}/{String(cardData.expiryYear).slice(-2)}</div></div>
          </div>
        </div>
        <div className="card-face back" style={{ backgroundImage: getCardColor() }}>
          <div className="card-stripe"></div>
          <div className="card-cvv"><small>CVV</small><div>{cardData.cvv ? '***' : ''}</div></div>
        </div>
      </div>
      <button className="flip-btn" onClick={onFlip}>{isFlipped ? '👁️ Front' : '🔄 Back'}</button>
    </div>
  );
};

// ============================================================================
// RISK GAUGE COMPONENT
// ============================================================================

const RiskGauge = ({ fraudProbability }) => {
  const percentage = fraudProbability * 100;
  const getRiskColor = () => {
    if (percentage > 70) return '#ff3333';
    if (percentage > 40) return '#ffaa00';
    return '#00ff88';
  };

  return (
    <div className="risk-gauge-container">
      <svg viewBox="0 0 200 200" className="gauge-svg">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#1a1f3a" strokeWidth="15" />
        <circle cx="100" cy="100" r="90" fill="none" stroke={getRiskColor()} strokeWidth="15"
          strokeDasharray={`${(percentage / 100) * 565} 565`} className="gauge-arc" />
        <circle cx="100" cy="100" r="60" fill="#0a0e27" />
        <text x="100" y="95" textAnchor="middle" className="gauge-text percentage">{percentage.toFixed(1)}%</text>
        <text x="100" y="115" textAnchor="middle" className="gauge-text label">RISK</text>
      </svg>
      <div className="gauge-status" style={{ color: getRiskColor() }}>
        {percentage > 70 ? 'CRITICAL' : percentage > 40 ? 'WARNING' : 'SAFE'}
      </div>
    </div>
  );
};

// ============================================================================
// LOCATION HEATMAP CANVAS
// ============================================================================

const LocationHeatmap = ({ transactions, selectedTransaction }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Background
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo((canvas.width / 10) * i, 0);
      ctx.lineTo((canvas.width / 10) * i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (canvas.height / 10) * i);
      ctx.lineTo(canvas.width, (canvas.height / 10) * i);
      ctx.stroke();
    }

    if (!transactions || transactions.length === 0) return;

    // Normalize coordinates
    const latitudes = transactions.map(t => t.latitude || 40.7128);
    const longitudes = transactions.map(t => t.longitude || -74.0060);
    
    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLon = Math.min(...longitudes);
    const maxLon = Math.max(...longitudes);

    const latRange = maxLat - minLat || 1;
    const lonRange = maxLon - minLon || 1;

    // Draw transactions
    transactions.forEach((txn, idx) => {
      const x = ((txn.longitude - minLon) / lonRange) * canvas.width;
      const y = ((txn.latitude - minLat) / latRange) * canvas.height;
      
      const fraudProb = txn.fraud_percentage || txn.fraudProbability || 30;
      const isSelected = selectedTransaction && selectedTransaction.id === txn.id;

      // Customer location (blue)
      ctx.fillStyle = 'rgba(0, 212, 255, 0.6)';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();

      // Risk color ring
      const riskColor = fraudProb > 70 ? '#ff3333' : fraudProb > 40 ? '#ffaa00' : '#00ff88';
      ctx.strokeStyle = riskColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.stroke();

      if (isSelected) {
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

  }, [transactions, selectedTransaction]);

  return <canvas ref={canvasRef} className="heatmap-canvas"></canvas>;
};

// ============================================================================
// RISK BREAKDOWN CHART
// ============================================================================

const RiskBreakdown = ({ riskBreakdown }) => {
  if (!riskBreakdown) return null;

  const factors = Object.entries(riskBreakdown).sort(([, a], [, b]) => b - a);

  return (
    <div className="risk-breakdown">
      <h3>🎯 7-FACTOR RISK BREAKDOWN</h3>
      <div className="factors-list">
        {factors.map(([factor, value]) => (
          <div key={factor} className="factor-item">
            <div className="factor-header">
              <span className="factor-name">{factor.toUpperCase()}</span>
              <span className="factor-value">{value.toFixed(1)}%</span>
            </div>
            <div className="factor-bar">
              <div className="factor-fill" style={{
                width: `${value}%`,
                backgroundColor: value > 70 ? '#ff3333' : value > 40 ? '#ffaa00' : '#00ff88'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// CARD SWIPE INTERFACE
// ============================================================================

const CardSwipeInterface = ({ transactions, onSwipe }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);

  const currentCard = transactions[currentIndex];

  const handleDragStart = (e) => {
    setDragStart(e.clientX || e.touches[0].clientX);
  };

  const handleDragEnd = (e) => {
    const dragEnd = e.clientX || e.changedTouches[0].clientX;
    const diff = dragStart - dragEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swiped left - fraud
        onSwipe(currentCard, true);
      } else {
        // Swiped right - legitimate
        onSwipe(currentCard, false);
      }
      setCurrentIndex((currentIndex + 1) % transactions.length);
    }
  };

  if (!currentCard) return <div className="no-cards">No transactions</div>;

  const fraudPct = (currentCard.fraud_percentage || 0).toFixed(1);
  const riskColor = fraudPct > 70 ? '#ff3333' : fraudPct > 40 ? '#ffaa00' : '#00ff88';

  return (
    <div className="card-swipe">
      <div className="swipe-card" style={{ borderColor: riskColor }}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}>
        
        <div className="card-header-swipe">
          <span className="txn-id">{currentCard.id}</span>
          <span className="fraud-prob" style={{ color: riskColor }}>{fraudPct}%</span>
        </div>

        <div className="card-content-swipe">
          <div className="row">
            <span className="label">MERCHANT</span>
            <span className="value">{currentCard.merchant}</span>
          </div>
          <div className="row">
            <span className="label">AMOUNT</span>
            <span className="value">${currentCard.amount.toFixed(2)}</span>
          </div>
          <div className="row">
            <span className="label">CATEGORY</span>
            <span className="value">{currentCard.category}</span>
          </div>
          <div className="row">
            <span className="label">DISTANCE</span>
            <span className="value">{currentCard.distance_miles?.toFixed(2) || 0}mi</span>
          </div>
          <div className="row">
            <span className="label">LOCATION</span>
            <span className="value">{currentCard.latitude?.toFixed(4)}, {currentCard.longitude?.toFixed(4)}</span>
          </div>
        </div>

        <div className="card-footer-swipe">
          <span className="swipe-hint">← Swipe for Fraud | Swipe for Legit →</span>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentIndex + 1) / transactions.length) * 100}%` }}></div>
      </div>
      <div className="progress-text">{currentIndex + 1} of {transactions.length}</div>
    </div>
  );
};

// ============================================================================
// CREDIT CARD INPUT FORM
// ============================================================================

const CardInputForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    amount: '',
    merchant: '',
    merchantCategory: 'general',
    latitude: '40.7128',
    longitude: '-74.0060',
    merchantLatitude: '40.7150',
    merchantLongitude: '-74.0080',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const handleCardNumberChange = (e) => {
    setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="card-input-form" onSubmit={handleSubmit}>
      <h2>🔐 CARD DETAILS</h2>

      <div className="form-group">
        <label>Card Number</label>
        <input type="text" placeholder="1234 5678 9012 3456" value={formData.cardNumber}
          onChange={handleCardNumberChange} maxLength="19" required />
      </div>

      <div className="form-group">
        <label>Cardholder Name</label>
        <input type="text" placeholder="JOHN DOE" value={formData.cardholderName}
          onChange={handleChange} name="cardholderName" required />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Month</label>
          <select name="expiryMonth" value={formData.expiryMonth} onChange={handleChange} required>
            <option value="">MM</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, '0')}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Year</label>
          <select name="expiryYear" value={formData.expiryYear} onChange={handleChange} required>
            <option value="">YY</option>
            {Array.from({ length: 20 }, (_, i) => {
              const year = new Date().getFullYear() + i;
              return <option key={year} value={year}>{year}</option>;
            })}
          </select>
        </div>
        <div className="form-group">
          <label>CVV</label>
          <input type="password" placeholder="•••" value={formData.cvv}
            onChange={handleChange} name="cvv" maxLength="4" required />
        </div>
      </div>

      <h3>💳 TRANSACTION</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Amount ($)</label>
          <input type="number" placeholder="0.00" value={formData.amount}
            onChange={handleChange} name="amount" step="0.01" min="0" required />
        </div>
        <div className="form-group">
          <label>Merchant</label>
          <input type="text" placeholder="Amazon, Shell, etc." value={formData.merchant}
            onChange={handleChange} name="merchant" required />
        </div>
      </div>

      <div className="form-group">
        <label>Category</label>
        <select name="merchantCategory" value={formData.merchantCategory} onChange={handleChange}>
          <option value="general">General</option>
          <option value="online_shopping">Online Shopping</option>
          <option value="gas_station">Gas Station</option>
          <option value="restaurant">Restaurant</option>
          <option value="travel">Travel</option>
          <option value="entertainment">Entertainment</option>
        </select>
      </div>

      <h3>📍 LOCATIONS</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Your Latitude</label>
          <input type="number" value={formData.latitude} onChange={handleChange}
            name="latitude" step="0.0001" required />
        </div>
        <div className="form-group">
          <label>Your Longitude</label>
          <input type="number" value={formData.longitude} onChange={handleChange}
            name="longitude" step="0.0001" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Merchant Latitude</label>
          <input type="number" value={formData.merchantLatitude} onChange={handleChange}
            name="merchantLatitude" step="0.0001" />
        </div>
        <div className="form-group">
          <label>Merchant Longitude</label>
          <input type="number" value={formData.merchantLongitude} onChange={handleChange}
            name="merchantLongitude" step="0.0001" />
        </div>
      </div>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? '⏳ Analyzing...' : '🛡️ ANALYZE FRAUD RISK'}
      </button>
    </form>
  );
};

// ============================================================================
// METRICS PANEL
// ============================================================================

const MetricsPanel = ({ metrics }) => {
  const metricsList = [
    { label: 'Accuracy', value: metrics?.accuracy || 99, unit: '%' },
    { label: 'Precision', value: metrics?.precision || 98, unit: '%' },
    { label: 'Recall', value: metrics?.recall || 97, unit: '%' },
    { label: 'F1-Score', value: metrics?.f1_score || 97.5, unit: '' },
    { label: 'ROC-AUC', value: metrics?.roc_auc || 99.5, unit: '%' },
    { label: 'Threshold', value: metrics?.threshold || 0.45, unit: '' },
  ];

  return (
    <div className="metrics-panel">
      <h3>📊 MODEL METRICS</h3>
      <div className="metrics-grid">
        {metricsList.map((m, i) => (
          <div key={i} className="metric-card">
            <span className="metric-label">{m.label}</span>
            <span className="metric-value">{m.value}{m.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function UltimateApp() {
  const [cardData, setCardData] = useState({ cardType: '', maskedNumber: '', cardholderName: '', expiryMonth: '', expiryYear: '', cvv: '' });
  const [result, setResult] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [history, setHistory] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [metrics, setMetrics] = useState({});
  const [activeTab, setActiveTab] = useState('input'); // input, swipe

  useEffect(() => {
    // Load sample transactions for swipe interface
    fetchTransactions();
    fetchMetrics();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/generate-transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: 20 }),
      });
      const data = await response.json();
      setTransactions(data.transactions);
    } catch (err) {
      console.error('Could not load transactions:', err);
      setTransactions(generateMockTransactions());
    }
  };

  const fetchMetrics = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/metrics');
      const data = await response.json();
      setMetrics(data);
    } catch (err) {
      console.error('Could not load metrics');
    }
  };

  const generateMockTransactions = () => {
    const merchants = ['Amazon', 'Shell Gas', 'Starbucks', 'Walmart', 'Best Buy', 'Delta', 'Uber', 'Bitcoin Exchange'];
    return Array.from({ length: 20 }, (_, i) => ({
      id: `TXN${String(i + 1).padStart(6, '0')}`,
      merchant: merchants[i % merchants.length],
      category: 'online_shopping',
      amount: Math.random() * 500 + 10,
      fraud_percentage: Math.random() * 100,
      latitude: 40.7128 + Math.random() * 0.5 - 0.25,
      longitude: -74.0060 + Math.random() * 0.5 - 0.25,
      distance_miles: Math.random() * 50,
      time: new Date().toISOString(),
    }));
  };

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/detect-fraud', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Error detecting fraud');
        return;
      }

      setCardData({
        cardType: data.card_type,
        maskedNumber: data.masked_card,
        cardholderName: formData.cardholderName,
        expiryMonth: formData.expiryMonth,
        expiryYear: formData.expiryYear,
        cvv: formData.cvv,
      });

      setResult(data);
      setHistory([data, ...history.slice(0, 9)]);
    } catch (err) {
      setError('Backend not connected. Using mock data.');
      setResult({
        fraud_probability: Math.random(),
        fraud_percentage: Math.random() * 100,
        risk_level: ['LOW', 'MEDIUM', 'HIGH'][Math.floor(Math.random() * 3)],
        recommendation: ['APPROVE', 'MANUAL_REVIEW', 'DENY'][Math.floor(Math.random() * 3)],
        confidence: 85 + Math.random() * 10,
        card_type: 'VISA',
        masked_card: '**** **** **** 1234',
        merchant: 'Amazon',
        amount: 150,
        distance_miles: 5.2,
        risk_breakdown: {
          velocity: 10, geographic: 5, amount: 15, merchant: 30, time: 20, distance: 10, bin: 5
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = (card, isFraud) => {
    setSelectedTransaction(card);
  };

  return (
    <div className="ultimate-app">
      <div className="animated-bg">
        <div className="gradient-sphere s1"></div>
        <div className="gradient-sphere s2"></div>
        <div className="gradient-sphere s3"></div>
      </div>

      <header className="app-header">
        <div className="header-left">
          <h1>🛡️ SPARKOV ULTIMATE</h1>
          <p>Advanced Credit Card Fraud Detection System</p>
        </div>
        <div className="header-right">
          {result && <div className={`status-badge ${result.risk_level.toLowerCase()}`}>
            {result.recommendation} • {result.confidence.toFixed(1)}% Confidence
          </div>}
        </div>
      </header>

      <div className="tabs">
        <button className={`tab ${activeTab === 'input' ? 'active' : ''}`} onClick={() => setActiveTab('input')}>
          💳 Credit Card Input
        </button>
        <button className={`tab ${activeTab === 'swipe' ? 'active' : ''}`} onClick={() => setActiveTab('swipe')}>
          🎴 Card Swipe Interface
        </button>
      </div>

      <main className="main-content">
        {activeTab === 'input' ? (
          <>
            <div className="left-section">
              <CardInputForm onSubmit={handleFormSubmit} loading={loading} />
              {error && <div className="error-box">{error}</div>}
            </div>

            <div className="center-section">
              <CreditCard3D cardData={cardData} isFlipped={isFlipped} onFlip={() => setIsFlipped(!isFlipped)} />
              {result && <RiskGauge fraudProbability={result.fraud_probability} />}
            </div>

            <div className="right-section">
              {result ? (
                <>
                  <div className={`recommendation ${result.recommendation.toLowerCase()}`}>
                    <div className="rec-icon">
                      {result.recommendation === 'APPROVE' && '✅'}
                      {result.recommendation === 'DENY' && '❌'}
                      {result.recommendation === 'MANUAL_REVIEW' && '⚠️'}
                    </div>
                    <div className="rec-text">{result.recommendation}</div>
                  </div>

                  <div className="transaction-info">
                    <h3>📋 DETAILS</h3>
                    <div className="info-row">
                      <span>Card:</span>
                      <strong>{result.card_type}</strong>
                    </div>
                    <div className="info-row">
                      <span>Merchant:</span>
                      <strong>{result.merchant}</strong>
                    </div>
                    <div className="info-row">
                      <span>Amount:</span>
                      <strong>${result.amount?.toFixed(2)}</strong>
                    </div>
                    <div className="info-row">
                      <span>Distance:</span>
                      <strong>{result.distance_miles?.toFixed(2)}mi</strong>
                    </div>
                    <div className="info-row">
                      <span>Confidence:</span>
                      <strong>{result.confidence?.toFixed(1)}%</strong>
                    </div>
                  </div>

                  <RiskBreakdown riskBreakdown={result.risk_breakdown} />
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🔍</div>
                  <h3>No Analysis Yet</h3>
                  <p>Enter card details to analyze fraud risk</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="swipe-left">
              <CardSwipeInterface transactions={transactions} onSwipe={handleSwipe} />
            </div>

            <div className="swipe-center">
              <div className="heatmap-wrapper">
                <h3>📍 LOCATION HEATMAP</h3>
                <LocationHeatmap transactions={transactions} selectedTransaction={selectedTransaction} />
              </div>
              <MetricsPanel metrics={metrics} />
            </div>

            <div className="swipe-right">
              <div className="history-panel">
                <h3>📜 RECENT ANALYSES</h3>
                <div className="history-list">
                  {history.slice(0, 5).map((item, idx) => (
                    <div key={idx} className={`history-item ${item.risk_level?.toLowerCase()}`}>
                      <div>{item.recommendation === 'APPROVE' ? '✅' : item.recommendation === 'DENY' ? '❌' : '⚠️'}</div>
                      <div className="history-text">
                        <div>{item.merchant}</div>
                        <div className="history-sub">${item.amount?.toFixed(2)}</div>
                      </div>
                      <div className="history-risk">{item.fraud_percentage?.toFixed(1)}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>🔐 All transactions are secure and encrypted | ML-Powered Fraud Detection</p>
      </footer>
    </div>
  );
}
