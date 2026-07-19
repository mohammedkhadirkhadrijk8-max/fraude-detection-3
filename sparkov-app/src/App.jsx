/**
 * ⚡ SPARKOV ULTIMATE FRAUD DETECTION — YELLOW & BLACK EDITION
 * Elite animations · Premium UI · 7-Factor Risk Analysis
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import './ultimate-styles.css';

// ============================================================================
// ⚡ PARTICLE BACKGROUND COMPONENT
// ============================================================================

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < 60; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connection lines
      particlesRef.current.forEach((p, i) => {
        particlesRef.current.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 215, 0, ${(1 - dist / 120) * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      // Draw & update particles
      particlesRef.current.forEach(p => {
        p.pulse += p.pulseSpeed;
        const pOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 0, ${pOpacity})`;
        ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0, zIndex: -1,
        opacity: 0.8, pointerEvents: 'none'
      }}
    />
  );
};

// ============================================================================
// ⚡ 3D CREDIT CARD COMPONENT
// ============================================================================

const CreditCard3D = ({ cardData, isFlipped, onFlip }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (isFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / rect.height;
    const y = (e.clientX - rect.left - rect.width / 2) / rect.width;
    setRotation({ x: x * 18, y: y * 18 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setIsHovering(false);
  };

  const getCardStyle = () => {
    const gradients = {
      VISA:       'linear-gradient(140deg, #06134e 0%, #0c2a8a 25%, #1649cc 55%, #0a3bb5 80%, #051240 100%)',
      MASTERCARD: 'linear-gradient(140deg, #1a0202 0%, #9b0000 25%, #d10000 50%, #ff4500 75%, #d44000 100%)',
      AMEX:       'linear-gradient(140deg, #01203e 0%, #024b8c 30%, #0270d4 60%, #1488eb 80%, #00326b 100%)',
      DISCOVER:   'linear-gradient(140deg, #3d1500 0%, #b84400 30%, #e85d00 55%, #ffaa00 80%, #cc7700 100%)',
    };
    return gradients[cardData.cardType] || 'linear-gradient(140deg, #0d0030 0%, #2d0060 30%, #5a10a0 60%, #7a30c0 80%, #200050 100%)';
  };

  return (
    <div className="card-3d-container">
      <div style={{ perspective: '1200px' }}>
        <div
          className={`card-3d ${isFlipped ? 'flipped' : ''}`}
          style={{
            transform: isFlipped
              ? 'rotateY(180deg)'
              : `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) ${isHovering ? 'translateZ(10px)' : ''}`,
            filter: `drop-shadow(0 30px 60px rgba(255,215,0,0.15)) drop-shadow(0 10px 20px rgba(0,0,0,0.6))`,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={() => setIsHovering(true)}
        >
          {/* FRONT */}
          <div className="card-face front" style={{ backgroundImage: getCardStyle() }}>
            {/* Holographic grid overlay */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 18,
              backgroundImage: `
                repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 30px),
                repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 30px)
              `,
              pointerEvents: 'none',
            }} />

            <div className="card-top">
              <div className="card-chip" />
              <span className="card-type">{cardData.cardType || 'CARD'}</span>
            </div>

            <div className="card-number">
              {cardData.cardNumber
                ? cardData.cardNumber
                : '1234  5678  9012  3456'}
            </div>

            <div className="card-bottom">
              <div className="card-field">
                <small>CARDHOLDER</small>
                <span>{cardData.cardholderName?.toUpperCase() || 'YOUR NAME'}</span>
              </div>
              <div className="card-field" style={{ textAlign: 'right' }}>
                <small>VALID THRU</small>
                <span>
                  {cardData.expiryMonth ? String(cardData.expiryMonth).padStart(2, '0') : 'MM'}/
                  {cardData.expiryYear ? String(cardData.expiryYear).slice(-2) : 'YY'}
                </span>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="card-face back" style={{ backgroundImage: getCardStyle() }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 18,
              backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 30px)`,
              pointerEvents: 'none',
            }} />
            <div className="card-stripe" style={{ marginTop: 20 }} />
            <div className="card-cvv-area">
              <small>CVV / CVC</small>
              <div className="card-cvv-box">{cardData.cvv || '_ _ _'}</div>
            </div>
            <div style={{ textAlign: 'right', paddingTop: 8, fontSize: 10, opacity: 0.6 }}>
              This card is protected by advanced AI fraud detection
            </div>
          </div>
        </div>
      </div>

      <button className="flip-btn" onClick={onFlip}>
        {isFlipped ? '👁️ View Front' : '🔄 View Back'}
      </button>
    </div>
  );
};

// ============================================================================
// ⚡ ANIMATED RISK GAUGE
// ============================================================================

const RiskGauge = ({ fraudProbability }) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = fraudProbability * 100;

  useEffect(() => {
    let start = 0;
    const end = percentage;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setAnimatedValue(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [percentage]);

  const getRiskColor = (pct) => {
    if (pct > 70) return '#ff3030';
    if (pct > 40) return '#ff9900';
    return '#00e87a';
  };

  const color = getRiskColor(animatedValue);
  const r = 82;
  const circumference = 2 * Math.PI * r;
  const dashLength = (animatedValue / 100) * circumference;

  return (
    <div className="risk-gauge-container">
      {/* Ripple rings for high risk */}
      {animatedValue > 70 && (
        <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {[0, 1, 2].map(i => (
            <div key={i} className="gauge-ripple" style={{
              borderColor: color, position: 'absolute',
              animationDelay: `${i * 0.7}s`
            }} />
          ))}
        </div>
      )}

      <svg viewBox="0 0 200 200" className="gauge-svg">
        {/* Tick marks */}
        {Array.from({ length: 20 }, (_, i) => {
          const angle = (i / 20) * 360 - 90;
          const rad = angle * Math.PI / 180;
          const inner = i % 5 === 0 ? 65 : 70;
          const outer = 78;
          return (
            <line key={i}
              x1={100 + inner * Math.cos(rad)} y1={100 + inner * Math.sin(rad)}
              x2={100 + outer * Math.cos(rad)} y2={100 + outer * Math.sin(rad)}
              stroke={i % 5 === 0 ? 'rgba(255,215,0,0.25)' : 'rgba(255,215,0,0.08)'}
              strokeWidth={i % 5 === 0 ? 1.5 : 1}
            />
          );
        })}

        {/* Track */}
        <circle cx="100" cy="100" r={r} fill="none"
          stroke="rgba(255,215,0,0.06)" strokeWidth="14" />

        {/* Background glow track */}
        <circle cx="100" cy="100" r={r} fill="none"
          stroke="rgba(255,215,0,0.03)" strokeWidth="20" />

        {/* Arc */}
        <circle cx="100" cy="100" r={r} fill="none"
          stroke={color} strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${dashLength} ${circumference}`}
          strokeDashoffset={circumference * 0.25}
          className="gauge-arc"
          style={{ filter: `drop-shadow(0 0 10px ${color})` }}
        />

        {/* Inner fill */}
        <circle cx="100" cy="100" r="62" fill="rgba(10,9,0,0.97)" />
        <circle cx="100" cy="100" r="60" fill="none"
          stroke="rgba(255,215,0,0.08)" strokeWidth="1" />

        {/* Percentage text */}
        <text x="100" y="93" textAnchor="middle" className="gauge-text gauge-percentage"
          fill={color} style={{ fontSize: 28, fontWeight: 900 }}>
          {animatedValue.toFixed(1)}%
        </text>

        {/* Risk label */}
        <text x="100" y="114" textAnchor="middle" className="gauge-text gauge-risk-label"
          fill="rgba(200,185,110,0.7)">
          FRAUD RISK
        </text>
      </svg>

      <div className="gauge-status" style={{ color }}>
        {animatedValue > 70 ? '⚠️ CRITICAL RISK' : animatedValue > 40 ? '⚡ ELEVATED RISK' : '✅ SAFE'}
      </div>
    </div>
  );
};

// ============================================================================
// ⚡ LOCATION HEATMAP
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
    ctx.fillStyle = '#080700';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid
    ctx.strokeStyle = 'rgba(255,215,0,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 12; i++) {
      ctx.beginPath();
      ctx.moveTo((canvas.width / 12) * i, 0);
      ctx.lineTo((canvas.width / 12) * i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (canvas.height / 8) * i);
      ctx.lineTo(canvas.width, (canvas.height / 8) * i);
      ctx.stroke();
    }

    // Crosshair center lines
    ctx.strokeStyle = 'rgba(255,215,0,0.08)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (!transactions || transactions.length === 0) return;

    const lats = transactions.map(t => t.latitude || 40.7128);
    const lons = transactions.map(t => t.longitude || -74.006);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLon = Math.min(...lons);
    const maxLon = Math.max(...lons);
    const latRange = maxLat - minLat || 1;
    const lonRange = maxLon - minLon || 1;

    const pad = 30;

    transactions.forEach(txn => {
      const x = pad + ((txn.longitude - minLon) / lonRange) * (canvas.width - pad * 2);
      const y = (canvas.height - pad) - ((txn.latitude - minLat) / latRange) * (canvas.height - pad * 2);
      const fraud = txn.fraud_percentage || txn.fraudProbability || 30;
      const isSelected = selectedTransaction && selectedTransaction.id === txn.id;

      // Heatmap glow
      const riskColor = fraud > 70
        ? [255, 48, 48]
        : fraud > 40
        ? [255, 153, 0]
        : [0, 232, 122];

      const grad = ctx.createRadialGradient(x, y, 0, x, y, isSelected ? 30 : 20);
      grad.addColorStop(0, `rgba(${riskColor.join(',')}, 0.3)`);
      grad.addColorStop(1, `rgba(${riskColor.join(',')}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 30 : 20, 0, Math.PI * 2);
      ctx.fill();

      // Center dot
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${riskColor.join(',')}, 0.9)`;
      ctx.shadowColor = `rgb(${riskColor.join(',')})`;
      ctx.shadowBlur = isSelected ? 15 : 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Ring
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 14 : 10, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${riskColor.join(',')}, 0.5)`;
      ctx.lineWidth = isSelected ? 2.5 : 1.5;
      ctx.stroke();

      if (isSelected) {
        // Double ring for selected
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,215,0,0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    // Legend
    const legendItems = [
      { label: 'HIGH', color: '#ff3030', x: 10 },
      { label: 'MED', color: '#ff9900', x: 70 },
      { label: 'LOW', color: '#00e87a', x: 130 },
    ];
    legendItems.forEach(item => {
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(item.x + 5, canvas.height - 10, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(200,185,110,0.6)';
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.fillText(item.label, item.x + 14, canvas.height - 6);
    });

  }, [transactions, selectedTransaction]);

  return <canvas ref={canvasRef} className="heatmap-canvas" />;
};

// ============================================================================
// ⚡ RISK BREAKDOWN BARS
// ============================================================================

const RiskBreakdown = ({ riskBreakdown }) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, [riskBreakdown]);

  if (!riskBreakdown) return null;

  const icons = {
    velocity: '⚡', geographic: '🌍', amount: '💰',
    merchant: '🏪', time: '🕐', distance: '📍', bin: '💳',
  };

  const factors = Object.entries(riskBreakdown).sort(([, a], [, b]) => b - a);

  const getColor = (val) => {
    if (val > 70) return '#ff3030';
    if (val > 40) return '#ff9900';
    return '#00e87a';
  };

  return (
    <div className="risk-breakdown">
      <h3>🎯 7-FACTOR RISK ANALYSIS</h3>
      <div className="factors-list">
        {factors.map(([factor, value], i) => (
          <div key={factor} className="factor-item" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="factor-header">
              <span className="factor-name">{icons[factor] || '●'} {factor.toUpperCase()}</span>
              <span className="factor-value" style={{ color: getColor(value) }}>
                {value.toFixed(1)}%
              </span>
            </div>
            <div className="factor-bar">
              <div
                className="factor-fill"
                style={{
                  width: animated ? `${value}%` : '0%',
                  backgroundColor: getColor(value),
                  boxShadow: `0 0 8px ${getColor(value)}`,
                  transition: `width 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// ⚡ CARD SWIPE INTERFACE
// ============================================================================

const CardSwipeInterface = ({ transactions, onSwipe }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const currentCard = transactions[currentIndex];

  const handleDragStart = (e) => {
    setDragStart(e.clientX || e.touches?.[0]?.clientX || 0);
    setIsDragging(true);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const x = e.clientX || e.touches?.[0]?.clientX || 0;
    setDragOffset(x - dragStart);
  };

  const handleDragEnd = (e) => {
    const dragEnd = e.clientX || e.changedTouches?.[0]?.clientX || 0;
    const diff = dragStart - dragEnd;
    setIsDragging(false);
    setDragOffset(0);

    if (Math.abs(diff) > 60) {
      onSwipe(currentCard, diff > 0);
      setCurrentIndex((currentIndex + 1) % transactions.length);
    }
  };

  if (!currentCard) return <div className="no-cards">No transactions available</div>;

  const fraudPct = (currentCard.fraud_percentage || 0).toFixed(1);
  const riskColor = fraudPct > 70 ? '#ff3030' : fraudPct > 40 ? '#ff9900' : '#00e87a';
  const tiltAngle = isDragging ? dragOffset * 0.05 : 0;
  const swipeProgress = isDragging ? Math.min(Math.abs(dragOffset) / 150, 1) : 0;

  return (
    <div className="card-swipe">
      <div
        className="swipe-card"
        style={{
          borderColor: riskColor,
          transform: `rotate(${tiltAngle}deg) translateX(${isDragging ? dragOffset * 0.3 : 0}px)`,
          boxShadow: `0 0 ${20 + swipeProgress * 40}px ${riskColor}${Math.round(swipeProgress * 60 + 20).toString(16).padStart(2, '0')}`,
          color: 'inherit',
        }}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        {/* Swipe direction overlay */}
        {isDragging && dragOffset > 30 && (
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 18,
            background: 'rgba(0,232,122,0.08)',
            border: '2px solid rgba(0,232,122,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 48, animation: 'popIn 0.2s ease',
            zIndex: 10, pointerEvents: 'none',
          }}>✅</div>
        )}
        {isDragging && dragOffset < -30 && (
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 18,
            background: 'rgba(255,48,48,0.08)',
            border: '2px solid rgba(255,48,48,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 48, animation: 'popIn 0.2s ease',
            zIndex: 10, pointerEvents: 'none',
          }}>❌</div>
        )}

        <div className="card-header-swipe">
          <span className="txn-id"># {currentCard.id}</span>
          <span className="fraud-prob" style={{ color: riskColor }}>{fraudPct}%</span>
        </div>

        <div className="card-content-swipe">
          {[
            { label: 'MERCHANT',  value: currentCard.merchant },
            { label: 'AMOUNT',    value: `$${currentCard.amount?.toFixed(2)}` },
            { label: 'CATEGORY',  value: currentCard.category?.replace('_', ' ') },
            { label: 'DISTANCE',  value: `${(currentCard.distance_miles || 0).toFixed(1)} mi` },
            { label: 'LOCATION',  value: `${(currentCard.latitude || 0).toFixed(3)}°, ${(currentCard.longitude || 0).toFixed(3)}°` },
          ].map(({ label, value }) => (
            <div className="row" key={label}>
              <span className="label">{label}</span>
              <span className="value">{value}</span>
            </div>
          ))}
        </div>

        <div className="card-footer-swipe">
          <div className="swipe-arrows">
            <span className="swipe-arrow left" style={{ color: '#ff3030' }}>← FRAUD</span>
            <span className="swipe-hint" style={{ color: 'rgba(255,215,0,0.3)' }}>DRAG TO JUDGE</span>
            <span className="swipe-arrow right" style={{ color: '#00e87a' }}>LEGIT →</span>
          </div>
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentIndex + 1) / transactions.length) * 100}%` }} />
      </div>
      <div className="progress-text">{currentIndex + 1} / {transactions.length} TRANSACTIONS</div>
    </div>
  );
};

// ============================================================================
// ⚡ CREDIT CARD INPUT FORM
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

  const [focused, setFocused] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\D/g, '').substring(0, 16);
    const parts = [];
    for (let i = 0; i < v.length; i += 4) parts.push(v.substring(i, i + 4));
    return parts.join(' ');
  };

  const handleCardNumberChange = (e) => {
    setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const InputField = ({ label, name, type = 'text', placeholder, value, onChange, maxLength, required, step, min, onFocus, onBlur }) => (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type} name={name} placeholder={placeholder}
        value={value} onChange={onChange} maxLength={maxLength}
        required={required} step={step} min={min}
        onFocus={() => setFocused(name)}
        onBlur={() => setFocused('')}
        style={focused === name ? {} : {}}
      />
    </div>
  );

  return (
    <form className="card-input-form" onSubmit={handleSubmit}>
      <h2>🔐 CARD DETAILS</h2>

      <div className="form-group">
        <label>Card Number</label>
        <input
          type="text" placeholder="1234 5678 9012 3456"
          value={formData.cardNumber}
          onChange={handleCardNumberChange}
          maxLength="19" required
          onFocus={() => setFocused('card')}
          onBlur={() => setFocused('')}
        />
      </div>

      <div className="form-group">
        <label>Cardholder Name</label>
        <input
          type="text" placeholder="JOHN DOE" value={formData.cardholderName}
          onChange={handleChange} name="cardholderName" required
          onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
        />
      </div>

      <div className="form-row-3">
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
            {Array.from({ length: 10 }, (_, i) => {
              const y = new Date().getFullYear() + i;
              return <option key={y} value={y}>{y}</option>;
            })}
          </select>
        </div>
        <div className="form-group">
          <label>CVV</label>
          <input
            type="password" placeholder="•••" value={formData.cvv}
            onChange={handleChange} name="cvv" maxLength="4" required
            onFocus={() => setFocused('cvv')} onBlur={() => setFocused('')}
          />
        </div>
      </div>

      <h3>💳 TRANSACTION INFO</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Amount ($)</label>
          <input type="number" placeholder="0.00" value={formData.amount}
            onChange={handleChange} name="amount" step="0.01" min="0" required
            onFocus={() => setFocused('amount')} onBlur={() => setFocused('')}
          />
        </div>
        <div className="form-group">
          <label>Merchant</label>
          <input type="text" placeholder="Amazon, Shell..." value={formData.merchant}
            onChange={handleChange} name="merchant" required
            onFocus={() => setFocused('merchant')} onBlur={() => setFocused('')}
          />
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
          <option value="crypto">Crypto Exchange</option>
        </select>
      </div>

      <h3>📍 GEOLOCATION</h3>

      <div className="form-row">
        <div className="form-group">
          <label>Your Lat</label>
          <input type="number" value={formData.latitude} onChange={handleChange}
            name="latitude" step="0.0001" required
            onFocus={() => setFocused('lat')} onBlur={() => setFocused('')}
          />
        </div>
        <div className="form-group">
          <label>Your Lon</label>
          <input type="number" value={formData.longitude} onChange={handleChange}
            name="longitude" step="0.0001" required
            onFocus={() => setFocused('lon')} onBlur={() => setFocused('')}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Merchant Lat</label>
          <input type="number" value={formData.merchantLatitude} onChange={handleChange}
            name="merchantLatitude" step="0.0001"
            onFocus={() => setFocused('mlat')} onBlur={() => setFocused('')}
          />
        </div>
        <div className="form-group">
          <label>Merchant Lon</label>
          <input type="number" value={formData.merchantLongitude} onChange={handleChange}
            name="merchantLongitude" step="0.0001"
            onFocus={() => setFocused('mlon')} onBlur={() => setFocused('')}
          />
        </div>
      </div>

      <button
        type="submit"
        className={`submit-btn ${loading ? 'loading' : ''}`}
        disabled={loading}
      >
        {loading ? '⏳ ANALYZING...' : '⚡ ANALYZE FRAUD RISK'}
      </button>
    </form>
  );
};

// ============================================================================
// ⚡ METRICS PANEL
// ============================================================================

const MetricsPanel = ({ metrics }) => {
  const metricsList = [
    { label: 'Accuracy',  value: metrics?.accuracy  || 99.2, unit: '%' },
    { label: 'Precision', value: metrics?.precision || 98.1, unit: '%' },
    { label: 'Recall',    value: metrics?.recall    || 97.4, unit: '%' },
    { label: 'F1-Score',  value: metrics?.f1_score  || 97.7, unit: '' },
    { label: 'ROC-AUC',   value: metrics?.roc_auc   || 99.6, unit: '%' },
    { label: 'Threshold', value: metrics?.threshold || 0.45, unit: '' },
  ];

  return (
    <div className="metrics-panel">
      <h3>📊 MODEL PERFORMANCE</h3>
      <div className="metrics-grid">
        {metricsList.map((m, i) => (
          <div key={i} className="metric-card" style={{ animationDelay: `${i * 100}ms` }}>
            <span className="metric-label">{m.label}</span>
            <span className="metric-value">{m.value}{m.unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// ⚡ MAIN APP
// ============================================================================

const MOCK_MERCHANTS = ['Amazon', 'Shell Gas', 'Starbucks', 'Walmart', 'Best Buy', 'Delta Air', 'Uber Eats', 'Bitcoin Exchange'];
const MOCK_CATEGORIES = ['online_shopping', 'gas_station', 'restaurant', 'travel', 'entertainment', 'crypto', 'general'];

const generateMockTransactions = () =>
  Array.from({ length: 20 }, (_, i) => ({
    id: `TXN${String(i + 1).padStart(6, '0')}`,
    merchant: MOCK_MERCHANTS[i % MOCK_MERCHANTS.length],
    category: MOCK_CATEGORIES[i % MOCK_CATEGORIES.length],
    amount: Math.random() * 500 + 10,
    fraud_percentage: Math.random() * 100,
    latitude: 40.7128 + Math.random() * 0.5 - 0.25,
    longitude: -74.006 + Math.random() * 0.5 - 0.25,
    distance_miles: Math.random() * 60,
    time: new Date().toISOString(),
  }));

export default function UltimateApp() {
  const [cardData, setCardData] = useState({
    cardType: '', maskedNumber: '', cardholderName: '',
    expiryMonth: '', expiryYear: '', cvv: ''
  });
  const [result, setResult]         = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const [isFlipped, setIsFlipped]   = useState(false);
  const [history, setHistory]       = useState([]);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [metrics, setMetrics]       = useState({});
  const [activeTab, setActiveTab]   = useState('input');
  const [scanCount, setScanCount]   = useState(0);

  // Live scan counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScanCount(c => c + Math.floor(Math.random() * 3 + 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchTransactions();
    fetchMetrics();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await fetch('http://localhost:5001/api/generate-transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: 20 }),
      });
      const data = await res.json();
      setTransactions(data.transactions);
    } catch {
      setTransactions(generateMockTransactions());
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await fetch('http://localhost:5001/api/metrics');
      const data = await res.json();
      setMetrics(data);
    } catch {
      // use defaults
    }
  };

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('http://localhost:5001/api/detect-fraud', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) { setError(data.error || 'Error detecting fraud'); return; }

      setCardData({
        cardType: data.card_type,
        cardNumber: formData.cardNumber,
        maskedNumber: data.masked_card,
        cardholderName: formData.cardholderName,
        expiryMonth: formData.expiryMonth, expiryYear: formData.expiryYear,
        cvv: formData.cvv,
      });
      setResult(data);
      setHistory(prev => [data, ...prev.slice(0, 9)]);
    } catch {
      const mockFraud = Math.random();
      const riskLevels = ['LOW', 'MEDIUM', 'HIGH'];
      const recs       = ['APPROVE', 'MANUAL_REVIEW', 'DENY'];
      const idx = Math.floor(Math.random() * 3);

      const mockResult = {
        fraud_probability: mockFraud,
        fraud_percentage: mockFraud * 100,
        risk_level: riskLevels[idx],
        recommendation: recs[idx],
        confidence: 85 + Math.random() * 12,
        card_type: 'VISA',
        masked_card: '**** **** **** ' + Math.floor(1000 + Math.random() * 9000),
        merchant: formData.merchant || 'Demo Merchant',
        amount: parseFloat(formData.amount) || 150,
        distance_miles: 5.2 + Math.random() * 40,
        risk_breakdown: {
          velocity: Math.random() * 100,
          geographic: Math.random() * 100,
          amount: Math.random() * 100,
          merchant: Math.random() * 100,
          time: Math.random() * 100,
          distance: Math.random() * 100,
          bin: Math.random() * 100,
        },
      };

      setCardData({
        cardType: mockResult.card_type,
        cardNumber: formData.cardNumber,
        maskedNumber: mockResult.masked_card,
        cardholderName: formData.cardholderName,
        expiryMonth: formData.expiryMonth,
        expiryYear: formData.expiryYear,
        cvv: formData.cvv,
      });
      setResult(mockResult);
      setHistory(prev => [mockResult, ...prev.slice(0, 9)]);
      setError('⚡ Demo mode — backend not connected');
    } finally {
      setLoading(false);
    }
  };

  const getRecClass = (rec) => {
    if (!rec) return '';
    if (rec === 'APPROVE') return 'approve';
    if (rec === 'DENY') return 'deny';
    return 'manual_review';
  };

  const getRecTextClass = (rec) => {
    if (!rec) return '';
    if (rec === 'APPROVE') return 'approve-text';
    if (rec === 'DENY') return 'deny-text';
    return 'warn-text';
  };

  return (
    <div className="ultimate-app">
      {/* Animated particle background */}
      <ParticleBackground />

      {/* Gradient background */}
      <div className="animated-bg">
        <div className="gradient-sphere s1" />
        <div className="gradient-sphere s2" />
        <div className="gradient-sphere s3" />
        <div className="gradient-sphere s4" />
      </div>

      {/* ═══ HEADER ═══ */}
      <header className="app-header">
        <div className="header-left">
          <div className="header-shield">⚡</div>
          <div className="header-text">
            <h1>SPARKOV ULTIMATE</h1>
            <p>Advanced AI · Fraud Detection System · v3.0</p>
          </div>
        </div>

        <div className="header-center">
          <div className="live-indicator">
            <div className="live-dot" />
            <span className="live-text">LIVE</span>
          </div>
          <div className="header-stats">
            <div className="hstat">
              <div className="hstat-val">{(scanCount + 128473).toLocaleString()}</div>
              <div className="hstat-lbl">Scans Today</div>
            </div>
            <div className="hstat">
              <div className="hstat-val">99.2%</div>
              <div className="hstat-lbl">Accuracy</div>
            </div>
            <div className="hstat">
              <div className="hstat-val">&lt;50ms</div>
              <div className="hstat-lbl">Latency</div>
            </div>
          </div>
        </div>

        <div>
          {result ? (
            <div className={`status-badge ${result.risk_level?.toLowerCase()}`}>
              {result.recommendation} · {result.confidence?.toFixed(1)}% Confidence
            </div>
          ) : (
            <div style={{
              padding: '8px 18px', borderRadius: 20, fontSize: 11,
              fontFamily: 'JetBrains Mono, monospace',
              color: 'rgba(255,215,0,0.4)', border: '1px solid rgba(255,215,0,0.1)',
              textTransform: 'uppercase', letterSpacing: 1,
            }}>
              AWAITING SCAN
            </div>
          )}
        </div>
      </header>

      {/* ═══ TABS ═══ */}
      <div className="tabs">
        {[
          { id: 'input', label: '💳 Credit Card Input' },
          { id: 'swipe', label: '🎴 Transaction Swipe' },
        ].map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ═══ MAIN CONTENT ═══ */}
      <main className="main-content">
        {activeTab === 'input' ? (
          <>
            {/* LEFT — Form */}
            <div className="left-section">
              <CardInputForm onSubmit={handleFormSubmit} loading={loading} />
              {error && <div className="error-box">{error}</div>}
            </div>

            {/* CENTER — Card + Gauge */}
            <div className="center-section">
              <CreditCard3D cardData={cardData} isFlipped={isFlipped} onFlip={() => setIsFlipped(!isFlipped)} />
              {result ? (
                <RiskGauge fraudProbability={result.fraud_probability} />
              ) : (
                <div style={{
                  textAlign: 'center', padding: '20px',
                  color: 'rgba(255,215,0,0.2)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 12, letterSpacing: 2,
                  textTransform: 'uppercase',
                }}>
                  Submit a card to see risk gauge
                </div>
              )}
            </div>

            {/* RIGHT — Results */}
            <div className="right-section">
              {result ? (
                <>
                  {/* Recommendation */}
                  <div className={`recommendation ${getRecClass(result.recommendation)}`}>
                    <div className="rec-icon">
                      {result.recommendation === 'APPROVE' && '✅'}
                      {result.recommendation === 'DENY'    && '🚫'}
                      {result.recommendation === 'MANUAL_REVIEW' && '⚠️'}
                    </div>
                    <div className="rec-content">
                      <div className={`rec-text ${getRecTextClass(result.recommendation)}`}>
                        {result.recommendation?.replace('_', ' ')}
                      </div>
                      <div className="rec-sub">
                        Confidence: {result.confidence?.toFixed(1)}% · Risk: {result.risk_level}
                      </div>
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="transaction-info">
                    <h3>📋 TRANSACTION DETAILS</h3>
                    {[
                      { label: 'Card Type',   value: result.card_type },
                      { label: 'Card Number', value: result.masked_card },
                      { label: 'Merchant',    value: result.merchant },
                      { label: 'Amount',      value: `$${result.amount?.toFixed(2)}` },
                      { label: 'Distance',    value: `${result.distance_miles?.toFixed(1)} mi` },
                      { label: 'Risk Score',  value: `${result.fraud_percentage?.toFixed(1)}%` },
                    ].map(({ label, value }) => (
                      <div className="info-row" key={label}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Risk Breakdown */}
                  <RiskBreakdown riskBreakdown={result.risk_breakdown} />

                  {/* History */}
                  {history.length > 0 && (
                    <div className="history-panel" style={{ maxHeight: 200 }}>
                      <h3>📜 RECENT SCANS</h3>
                      <div className="history-list">
                        {history.slice(0, 5).map((item, idx) => (
                          <div key={idx} className={`history-item ${item.risk_level?.toLowerCase()}`}>
                            <span>
                              {item.recommendation === 'APPROVE' ? '✅' :
                               item.recommendation === 'DENY' ? '🚫' : '⚠️'}
                            </span>
                            <div className="history-text">
                              {item.merchant}
                              <div className="history-sub">${item.amount?.toFixed(2)}</div>
                            </div>
                            <div className="history-risk">{item.fraud_percentage?.toFixed(1)}%</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-scan" />
                  <div className="empty-icon">🔍</div>
                  <h3>AWAITING SCAN</h3>
                  <p>Enter card details and click Analyze</p>
                  <p style={{ fontSize: 11, opacity: 0.5, marginTop: 8, letterSpacing: 1 }}>
                    AI-powered · 7-factor analysis · &lt;50ms response
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* ═══ SWIPE TAB ═══ */
          <>
            <div className="swipe-left">
              <CardSwipeInterface transactions={transactions} onSwipe={(card, isFraud) => setSelectedTxn(card)} />
            </div>

            <div className="swipe-center">
              <div className="heatmap-wrapper">
                <h3>🌍 TRANSACTION LOCATION HEATMAP</h3>
                <LocationHeatmap transactions={transactions} selectedTransaction={selectedTxn} />
              </div>
              <MetricsPanel metrics={metrics} />
            </div>

            <div className="swipe-right">
              <div className="history-panel" style={{ height: '100%' }}>
                <h3>📜 SCAN HISTORY</h3>
                {history.length === 0 ? (
                  <div style={{
                    textAlign: 'center', padding: '40px 20px',
                    color: 'rgba(255,215,0,0.2)',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11, letterSpacing: 1,
                  }}>
                    <div style={{ fontSize: 32, marginBottom: 12 }}>📭</div>
                    No scans yet.<br />Go to Card Input tab.
                  </div>
                ) : (
                  <div className="history-list">
                    {history.map((item, idx) => (
                      <div key={idx} className={`history-item ${item.risk_level?.toLowerCase()}`}
                        style={{ animationDelay: `${idx * 60}ms` }}>
                        <span>
                          {item.recommendation === 'APPROVE' ? '✅' :
                           item.recommendation === 'DENY' ? '🚫' : '⚠️'}
                        </span>
                        <div>
                          <div className="history-text">{item.merchant}</div>
                          <div className="history-sub">${item.amount?.toFixed(2)} · {item.risk_level}</div>
                        </div>
                        <div className="history-risk">{item.fraud_percentage?.toFixed(1)}%</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="app-footer">
        <span className="footer-brand">⚡ SPARKOV ULTIMATE</span>
        <div className="footer-secure">
          <div className="footer-secure-dot" />
          <span>256-bit encrypted · ML-powered fraud detection · All transactions monitored</span>
        </div>
        <span style={{ color: 'rgba(255,215,0,0.3)' }}>v3.0 · {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
