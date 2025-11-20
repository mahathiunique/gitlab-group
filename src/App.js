import React, { useState } from 'react';

const mockData = {
  codeQualityScore: 87,
  totalFiles: 156,
  filesReviewed: 142,
  issuesFound: 23,
  bugs: [
    { id: 1, severity: 'high', file: 'src/auth/login.js', line: 45, message: 'Potential SQL injection vulnerability', code: 'query = "SELECT * FROM users WHERE id = " + userId' },
    { id: 2, severity: 'medium', file: 'src/utils/helper.js', line: 128, message: 'Null pointer exception possible', code: 'const result = data.value.toString()' },
    { id: 3, severity: 'low', file: 'src/components/Form.jsx', line: 67, message: 'Unused variable declaration', code: 'const tempValue = props.data;' },
    { id: 4, severity: 'high', file: 'src/api/endpoints.js', line: 92, message: 'Hardcoded credentials detected', code: 'const API_KEY = "sk-1234567890abcdef"' }
  ],
  securityWarnings: [
    { id: 1, type: 'critical', title: 'SQL Injection Risk', description: 'User input not sanitized before database query', location: 'src/auth/login.js:45' },
    { id: 2, type: 'high', title: 'Exposed API Keys', description: 'Hardcoded API credentials in source code', location: 'src/api/endpoints.js:92' },
    { id: 3, type: 'medium', title: 'Weak Password Policy', description: 'Password validation accepts weak passwords', location: 'src/auth/validation.js:23' }
  ],
  improvements: [
    { id: 1, priority: 'high', title: 'Optimize Database Queries', description: 'Use query batching to reduce N+1 queries in user fetching', impact: 'Performance: ~40% faster', file: 'src/models/User.js' },
    { id: 2, priority: 'medium', title: 'Implement Error Boundaries', description: 'Add React error boundaries for better error handling', impact: 'Reliability: Prevents app crashes', file: 'src/App.jsx' },
    { id: 3, priority: 'low', title: 'Code Duplication', description: 'Extract repeated validation logic into utility function', impact: 'Maintainability: -120 lines of code', file: 'src/utils/' }
  ],
  testCases: [
    { id: 1, file: 'src/auth/login.js', function: 'authenticateUser()', generated: 'it("should reject invalid credentials", async () => { ... })', coverage: '+15%' },
    { id: 2, file: 'src/utils/helper.js', function: 'formatDate()', generated: 'it("should handle null date values", () => { ... })', coverage: '+8%' },
    { id: 3, file: 'src/api/endpoints.js', function: 'fetchUserData()', generated: 'it("should retry on network failure", async () => { ... })', coverage: '+12%' }
  ],
  aiComments: [
    { id: 1, file: 'src/components/Dashboard.jsx', line: 34, author: 'AI Reviewer', time: '5 min ago', comment: 'Consider memoizing this component with React.memo to prevent unnecessary re-renders', type: 'optimization' },
    { id: 2, file: 'src/auth/login.js', line: 45, author: 'AI Reviewer', time: '12 min ago', comment: 'SECURITY: This query is vulnerable to SQL injection. Use parameterized queries instead.', type: 'security' },
    { id: 3, file: 'src/utils/helper.js', line: 128, author: 'AI Reviewer', time: '18 min ago', comment: 'Add null check before calling .toString() to prevent runtime errors', type: 'bug' }
  ]
};

const StatCard = ({ title, value, subtitle, icon }) => (
  <div style={{
    background: 'rgba(20, 20, 35, 0.5)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(167, 139, 250, 0.1)',
    borderRadius: '20px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  }}>
    <div style={{ fontSize: '48px' }}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '8px', fontWeight: '500' }}>{title}</div>
      <div style={{ fontSize: '32px', fontWeight: '700', color: '#ffffff', marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '13px', color: '#a78bfa' }}>{subtitle}</div>
    </div>
  </div>
);

const CodeQualityScore = ({ score }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return '#a78bfa';
    if (score >= 60) return '#c084fc';
    return '#e879f9';
  };

  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div style={{
      background: 'rgba(20, 20, 35, 0.5)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(167, 139, 250, 0.1)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>Code Quality Score</h2>
      <div style={{ position: 'relative', margin: '24px 0' }}>
        <svg width="180" height="180">
          <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(167, 139, 250, 0.1)" strokeWidth="12" />
          <circle 
            cx="90" cy="90" r="70" fill="none" stroke={getScoreColor(score)} strokeWidth="12"
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
            transform="rotate(-90 90 90)" style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', fontWeight: '700', color: '#ffffff' }}>{score}</div>
          <div style={{ fontSize: '16px', color: '#9ca3af' }}>/ 100</div>
        </div>
      </div>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(167, 139, 250, 0.05)', borderRadius: '12px' }}>
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>Files Reviewed</span>
          <span style={{ color: '#a78bfa', fontWeight: '600', fontSize: '16px' }}>{mockData.filesReviewed}/{mockData.totalFiles}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(167, 139, 250, 0.05)', borderRadius: '12px' }}>
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>Issues Found</span>
          <span style={{ color: '#a78bfa', fontWeight: '600', fontSize: '16px' }}>{mockData.issuesFound}</span>
        </div>
      </div>
    </div>
  );
};

const BugsList = ({ bugs }) => {
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{
      background: 'rgba(20, 20, 35, 0.5)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(167, 139, 250, 0.1)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>🐛 Bugs & Issues</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {bugs.map(bug => (
          <div key={bug.id} style={{
            background: 'rgba(30, 30, 45, 0.5)',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{
                padding: '4px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '700',
                color: '#ffffff',
                background: getSeverityColor(bug.severity)
              }}>
                {bug.severity.toUpperCase()}
              </span>
              <span style={{ fontSize: '13px', color: '#9ca3af', fontFamily: 'Courier New, monospace' }}>{bug.file}:{bug.line}</span>
            </div>
            <div style={{ color: '#e5e7eb', marginBottom: '12px', fontSize: '14px' }}>{bug.message}</div>
            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              padding: '12px',
              borderRadius: '8px',
              overflowX: 'auto',
              fontFamily: 'Courier New, monospace',
              fontSize: '13px',
              color: '#a78bfa'
            }}>
              <code>{bug.code}</code>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SecurityWarnings = ({ warnings }) => {
  const getTypeIcon = (type) => {
    switch(type) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      default: return '🔵';
    }
  };

  return (
    <div style={{
      background: 'rgba(20, 20, 35, 0.5)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(167, 139, 250, 0.1)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>🛡️ Security Warnings</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {warnings.map(warning => (
          <div key={warning.id} style={{
            display: 'flex',
            gap: '16px',
            background: 'rgba(30, 30, 45, 0.5)',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '28px' }}>{getTypeIcon(warning.type)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '16px', color: '#ffffff', fontWeight: '600', margin: 0 }}>{warning.title}</h3>
                <span style={{
                  padding: '4px 12px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  borderRadius: '6px',
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  fontWeight: '700',
                  color: '#ef4444'
                }}>
                  {warning.type}
                </span>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '8px', lineHeight: '1.5', margin: '0 0 8px 0' }}>{warning.description}</p>
              <div style={{ fontSize: '13px', color: '#a78bfa', fontFamily: 'Courier New, monospace' }}>📍 {warning.location}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Improvements = ({ improvements }) => {
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#a78bfa';
      case 'medium': return '#c084fc';
      case 'low': return '#e879f9';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{
      background: 'rgba(20, 20, 35, 0.5)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(167, 139, 250, 0.1)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>💡 Suggested Improvements</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {improvements.map(improvement => (
          <div key={improvement.id} style={{
            display: 'flex',
            gap: '16px',
            background: 'rgba(30, 30, 45, 0.5)',
            borderRadius: '12px',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}>
            <div style={{
              padding: '16px',
              display: 'flex',
              alignItems: 'flex-start',
              borderLeft: `4px solid ${getPriorityColor(improvement.priority)}`
            }}>
              <span style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '11px',
                textTransform: 'uppercase',
                fontWeight: '700',
                color: '#ffffff',
                background: getPriorityColor(improvement.priority)
              }}>
                {improvement.priority}
              </span>
            </div>
            <div style={{ flex: 1, padding: '16px 16px 16px 0' }}>
              <h3 style={{ fontSize: '16px', color: '#ffffff', marginBottom: '8px', fontWeight: '600', margin: '0 0 8px 0' }}>{improvement.title}</h3>
              <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: '1.6', marginBottom: '12px', margin: '0 0 12px 0' }}>{improvement.description}</p>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '13px', color: '#a78bfa' }}>⚡ {improvement.impact}</span>
                <span style={{ fontSize: '13px', color: '#a78bfa' }}>📁 {improvement.file}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TestCases = ({ testCases }) => (
  <div style={{
    background: 'rgba(20, 20, 35, 0.5)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(167, 139, 250, 0.1)',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
  }}>
    <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>🧪 Auto-Generated Test Cases</h2>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {testCases.map(test => (
        <div key={test.id} style={{
          background: 'rgba(30, 30, 45, 0.5)',
          borderRadius: '12px',
          padding: '16px',
          borderLeft: '4px solid #a78bfa',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '13px', color: '#9ca3af', fontFamily: 'Courier New, monospace' }}>{test.file}</span>
            <span style={{
              padding: '4px 12px',
              background: 'rgba(167, 139, 250, 0.2)',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              color: '#a78bfa'
            }}>
              {test.coverage} coverage
            </span>
          </div>
          <div style={{ fontSize: '14px', color: '#c084fc', marginBottom: '12px', fontWeight: '500' }}>{test.function}</div>
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            padding: '12px',
            borderRadius: '8px',
            overflowX: 'auto',
            fontFamily: 'Courier New, monospace',
            fontSize: '13px',
            color: '#a78bfa'
          }}>
            <code>{test.generated}</code>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AIComments = ({ comments }) => {
  const getCommentTypeColor = (type) => {
    switch(type) {
      case 'security': return '#ef4444';
      case 'bug': return '#f59e0b';
      case 'optimization': return '#a78bfa';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{
      background: 'rgba(20, 20, 35, 0.5)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(167, 139, 250, 0.1)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '24px', color: '#ffffff', fontWeight: '600' }}>💬 AI Review Comments</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {comments.map(comment => (
          <div key={comment.id} style={{
            background: 'rgba(30, 30, 45, 0.5)',
            borderRadius: '12px',
            padding: '16px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  fontSize: '12px'
                }}>AI</div>
                <div>
                  <div style={{ fontSize: '14px', color: '#ffffff', fontWeight: '600' }}>{comment.author}</div>
                  <div style={{ fontSize: '12px', color: '#9ca3af' }}>{comment.time}</div>
                </div>
              </div>
              <span style={{
                padding: '4px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                textTransform: 'uppercase',
                fontWeight: '700',
                color: '#ffffff',
                background: getCommentTypeColor(comment.type)
              }}>
                {comment.type}
              </span>
            </div>
            <div style={{ fontSize: '13px', color: '#a78bfa', fontFamily: 'Courier New, monospace', marginBottom: '12px' }}>
              {comment.file}:{comment.line}
            </div>
            <div style={{
              color: '#e5e7eb',
              fontSize: '14px',
              lineHeight: '1.6',
              padding: '12px',
              background: 'rgba(167, 139, 250, 0.05)',
              borderRadius: '8px',
              borderLeft: '3px solid #a78bfa'
            }}>
              {comment.comment}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0b2e 100%)',
      color: '#e5e7eb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif'
    }}>
      <aside style={{
        width: '260px',
        background: 'rgba(15, 15, 25, 0.6)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(167, 139, 250, 0.1)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontSize: '32px' }}>🚀</div>
          <div>
            <div style={{
              fontSize: '20px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #a78bfa 0%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>GitLab AI</div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>Code Reviewer</div>
          </div>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'overview', icon: '📊', label: 'Overview' },
            { id: 'bugs', icon: '🐛', label: 'Bugs' },
            { id: 'security', icon: '🛡️', label: 'Security' },
            { id: 'improvements', icon: '💡', label: 'Improvements' },
            { id: 'tests', icon: '🧪', label: 'Test Cases' },
            { id: 'comments', icon: '💬', label: 'AI Comments' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: activeTab === item.id ? 'linear-gradient(135deg, rgba(167, 139, 250, 0.2), rgba(192, 132, 252, 0.2))' : 'transparent',
                border: 'none',
                borderRadius: '12px',
                color: activeTab === item.id ? '#ffffff' : '#9ca3af',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontSize: '15px',
                textAlign: 'left',
                width: '100%',
                boxShadow: activeTab === item.id ? '0 0 20px rgba(167, 139, 250, 0.3)' : 'none'
              }}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '32px 48px',
          background: 'rgba(15, 15, 25, 0.4)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(167, 139, 250, 0.1)'
        }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px', margin: '0 0 4px 0' }}>Code Review Dashboard</h1>
            <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>AI-powered code analysis and insights</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{
              padding: '10px 20px',
              background: 'rgba(167, 139, 250, 0.1)',
              border: '1px solid rgba(167, 139, 250, 0.3)',
              borderRadius: '10px',
              color: '#a78bfa',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}>🔄 Refresh</button>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              fontSize: '14px'
            }}>JS</div>
          </div>
        </header>

        <div style={{ flex: 1, padding: '32px 48px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {activeTab === 'overview' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <StatCard title="Code Quality" value={`${mockData.codeQualityScore}%`} subtitle="Excellent" icon="⭐" />
                <StatCard title="Bugs Found" value={mockData.bugs.length} subtitle="Need attention" icon="🐛" />
                <StatCard title="Security Issues" value={mockData.securityWarnings.length} subtitle="Critical alerts" icon="🛡️" />
                <StatCard title="Test Coverage" value="+35%" subtitle="With AI tests" icon="🧪" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
                <CodeQualityScore score={mockData.codeQualityScore} />
                <SecurityWarnings warnings={mockData.securityWarnings} />
              </div>

              <BugsList bugs={mockData.bugs} />
            </>
          )}

          {activeTab === 'bugs' && <BugsList bugs={mockData.bugs} />}
          {activeTab === 'security' && <SecurityWarnings warnings={mockData.securityWarnings} />}
          {activeTab === 'improvements' && <Improvements improvements={mockData.improvements} />}
          {activeTab === 'tests' && <TestCases testCases={mockData.testCases} />}
          {activeTab === 'comments' && <AIComments comments={mockData.aiComments} />}
        </div>
      </main>
    </div>
  );
}

export default App;