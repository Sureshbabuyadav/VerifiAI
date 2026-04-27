'use client';

import React, { useEffect, useState } from 'react';

export default function CredibilityDashboard({ data }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Animate score from 0 to target
    if (data && data.credibility_score !== undefined) {
      const targetScore = data.credibility_score;
      const duration = 1500; // ms
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutQuart)
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        
        setAnimatedScore(Math.round(targetScore * easeProgress));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [data]);

  if (!data) return null;

  const { verdict, reasoning, detected_bias } = data;

  const getVerdictClass = (verdict) => {
    const lower = verdict.toLowerCase();
    if (lower.includes('verified')) return 'verdict-verified';
    if (lower.includes('misleading')) return 'verdict-misleading';
    if (lower.includes('false')) return 'verdict-false';
    if (lower.includes('satire')) return 'verdict-satire';
    return 'verdict-unverifiable';
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--color-green)';
    if (score >= 50) return 'var(--color-yellow)';
    return 'var(--color-red)';
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ marginTop: '2rem' }}>
      <div className="dashboard-header">
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Analysis Results</h2>
          <span className={`verdict-badge ${getVerdictClass(verdict)}`}>
            {verdict}
          </span>
        </div>
        <div 
          className="score-circle" 
          style={{ 
            '--score-pct': `${animatedScore}%`,
            '--score-color': getScoreColor(data.credibility_score)
          }}
        >
          <span className="score-value">{animatedScore}%</span>
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Reasoning</h3>
        <ul className="reasoning-list">
          {reasoning && reasoning.length > 0 ? (
            reasoning.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))
          ) : (
            <li>No detailed reasoning provided.</li>
          )}
        </ul>
      </div>

      {detected_bias && (
        <div className="bias-section">
          <div className="bias-label">Detected Bias / Tone</div>
          <p>{detected_bias}</p>
        </div>
      )}
    </div>
  );
}
