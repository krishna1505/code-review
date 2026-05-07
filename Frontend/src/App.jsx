


import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState('')
  const [review, setReview] = useState(null)         // ab object hoga { stats, review }
  const [darkMode, setDarkMode] = useState(true)
  const [zoom, setZoom] = useState(100)
  const [loading, setLoading] = useState(false)
  const [spaces, setSpaces] = useState(4)

  // Cursor position tracking
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 })

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function reviewCode() {
    if (!code.trim()) return
    setLoading(true)
    setReview(null)
    try {
      const response = await axios.post(
  'https://code-review-backend-ldf6.onrender.com/ai/get-review',
  { code }
)
      // Backend ab { stats: {...}, review: {...} } return karta hai
      setReview(response.data)
    } catch (e) {
      // Error fallback — ek default error structure
      setReview({
        stats: { issues: 0, warnings: 0, correct: 0, level: 'Error' },
        review: {
          overallSummary: '❌ Could not connect to review server. Make sure backend is running on port 5000.',
          strengths: [],
          issuesFound: [],
          suggestions: [],
          conclusion: 'Please check your backend connection and try again.'
        }
      })
    }
    setLoading(false)
  }

  // Count lines in code
  const lineCount = Math.max(20, code.split('\n').length + 5)

  // Review data helpers
  const hasReview = review !== null
  const stats = review?.stats || { issues: 3, warnings: 2, correct: 12, level: 'Good' }
  const reviewData = review?.review || null

  return (
    <div className={`cr-root ${darkMode ? 'cr-dark' : 'cr-light'}`}>

      {/* ── NAVBAR ── */}
      <nav className="cr-nav">
        <div className="cr-nav-logo">
          <div className="cr-logo-icon">
            <span>&lt;/&gt;</span>
          </div>
          <span className="cr-logo-text">Code Review</span>
        </div>

        {/* Theme Toggle */}
        <div className="cr-theme-pill">
          <button
            className={`cr-theme-option ${!darkMode ? 'cr-theme-selected' : ''}`}
            onClick={() => setDarkMode(false)}
          >
            ☀️ Light
          </button>
          <button
            className={`cr-theme-option ${darkMode ? 'cr-theme-selected' : ''}`}
            onClick={() => setDarkMode(true)}
          >
            🌙 Dark
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="cr-zoom-wrap">
          <button className="cr-zoom-btn" onClick={() => setZoom(z => Math.max(70, z - 10))}>
            🔍−
          </button>
          <span className="cr-zoom-val">{zoom}%</span>
          <button className="cr-zoom-btn" onClick={() => setZoom(z => Math.min(150, z + 10))}>
            🔍+
          </button>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="cr-main" style={{ fontSize: `${zoom}%` }}>

        {/* ── LEFT: Editor Panel ── */}
        <div className="cr-editor-panel">
          {/* Panel Header */}
          <div className="cr-editor-header">
            <span className="cr-editor-header-icon">&lt;/&gt;</span>
            <span className="cr-editor-title">Write Code</span>
          </div>

          {/* Editor with line numbers */}
          <div className="cr-editor-body">
            {/* Line numbers */}
            <div className="cr-line-numbers">
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i + 1} className="cr-line-num">{i + 1}</div>
              ))}
            </div>

            {/* Code editor */}
            <div className="cr-editor-inner">
              <Editor
                value={code}
                onValueChange={c => setCode(c)}
                highlight={c => prism.highlight(c, prism.languages.javascript, 'javascript')}
                padding={0}
                style={{
                  fontFamily: '"Fira Code", "Fira Mono", monospace',
                  fontSize: 14,
                  minHeight: '100%',
                  background: 'transparent',
                  color: 'var(--cr-editor-text)',
                  lineHeight: '1.6',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Status bar */}
          <div className="cr-status-bar">
            <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
            <div className="cr-spaces-selector">
              <span>Spaces: {spaces}</span>
              <button className="cr-spaces-arrow" onClick={() => setSpaces(s => s === 2 ? 4 : 2)}>▾</button>
            </div>
          </div>

          {/* Review Code Button */}
          <button
            className={`cr-review-code-btn ${loading ? 'cr-review-loading' : ''}`}
            onClick={reviewCode}
            disabled={loading}
          >
            {loading ? (
              <><span className="cr-btn-spinner" /> Analyzing…</>
            ) : (
              <><span className="cr-btn-star">✦</span> Review Code</>
            )}
          </button>
        </div>

        {/* ── RIGHT: Review Panel ── */}
        <div className="cr-review-panel">
          {/* Panel Header */}
          <div className="cr-review-header">
            <span className="cr-review-header-icon">☰</span>
            <span className="cr-review-title">Review Summary</span>
            <button
              className={`cr-review-star-btn ${loading ? 'cr-spinning' : ''}`}
              onClick={reviewCode}
              title="Run AI Review"
            >
              ✦
            </button>
          </div>

          {/* ── Stats Row — DYNAMIC ── */}
          <div className="cr-stats-row">
            <div className="cr-stat cr-stat-issues">
              <span className="cr-stat-icon">⚠️</span>
              <span className="cr-stat-count">{stats.issues}</span>
              <span className="cr-stat-label">Issues</span>
            </div>
            <div className="cr-stat cr-stat-warnings">
              <span className="cr-stat-icon">❗</span>
              <span className="cr-stat-count">{stats.warnings}</span>
              <span className="cr-stat-label">Warnings</span>
            </div>
            <div className="cr-stat cr-stat-correct">
              <span className="cr-stat-icon">✅</span>
              <span className="cr-stat-count">{stats.correct}</span>
              <span className="cr-stat-label">Correct</span>
            </div>
            <div className="cr-stat cr-stat-level">
              <span className="cr-stat-icon">📈</span>
              <span className="cr-stat-count cr-good-text">{stats.level}</span>
              <span className="cr-stat-label">Level</span>
            </div>
          </div>

          {/* ── AI Complete Review ── */}
          <div className="cr-ai-review-box">
            <div className="cr-ai-review-header">
              <span className="cr-ai-star">✦</span>
              <span className="cr-ai-review-title">AI Complete Review</span>
              <button className="cr-ok-btn">✓ OK</button>
            </div>

            <div className="cr-ai-review-body">

              {/* Loading state */}
              {loading && (
                <div className="cr-loading-overlay">
                  <div className="cr-loading-spinner" />
                  <span>Analyzing your code…</span>
                </div>
              )}

              {/* ── DYNAMIC Review (after AI responds) ── */}
              {!loading && hasReview && reviewData && (
                <>
                  {/* Overall Summary */}
                  <div className="cr-section">
                    <div className="cr-section-title cr-purple">
                      <span>☰</span> Overall Summary
                    </div>
                    <p className="cr-section-text">{reviewData.overallSummary}</p>
                  </div>

                  {reviewData.strengths?.length > 0 && (
                    <>
                      <div className="cr-divider" />
                      <div className="cr-section">
                        <div className="cr-section-title cr-green">
                          <span>👍</span> Strengths
                        </div>
                        <ul className="cr-list">
                          {reviewData.strengths.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {reviewData.issuesFound?.length > 0 && (
                    <>
                      <div className="cr-divider" />
                      <div className="cr-section">
                        <div className="cr-section-title cr-red">
                          <span>🔴</span> Issues Found
                        </div>
                        <ul className="cr-list">
                          {reviewData.issuesFound.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {reviewData.suggestions?.length > 0 && (
                    <>
                      <div className="cr-divider" />
                      <div className="cr-section">
                        <div className="cr-section-title cr-blue">
                          <span>💡</span> Suggestions
                        </div>
                        <ul className="cr-list">
                          {reviewData.suggestions.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {reviewData.conclusion && (
                    <>
                      <div className="cr-divider" />
                      <div className="cr-section">
                        <div className="cr-section-title cr-green">
                          <span>✅</span> Conclusion
                        </div>
                        <p className="cr-section-text">{reviewData.conclusion}</p>
                      </div>
                    </>
                  )}
                </>
              )}

              {/* ── DEFAULT/Placeholder (jab koi review nahi) ── */}
              {!loading && !hasReview && (
                <>
                  <div className="cr-section">
                    <div className="cr-section-title cr-purple">
                      <span>☰</span> Overall Summary
                    </div>
                    <p className="cr-section-text">
                      The code is mostly well-structured and follows good programming practices.
                      There are a few issues and warnings that should be addressed to improve
                      code quality, readability, and maintainability.
                    </p>
                  </div>

                  <div className="cr-divider" />

                  <div className="cr-section">
                    <div className="cr-section-title cr-green">
                      <span>👍</span> Strengths
                    </div>
                    <ul className="cr-list">
                      <li>Clean and consistent code structure.</li>
                      <li>Good use of functions and modular approach.</li>
                      <li>Proper indentation and readability.</li>
                    </ul>
                  </div>

                  <div className="cr-divider" />

                  <div className="cr-section">
                    <div className="cr-section-title cr-red">
                      <span>🔴</span> Issues Found
                    </div>
                    <ul className="cr-list">
                      <li>Missing input validation in some cases.</li>
                      <li>Possible edge case not handled.</li>
                      <li>Some variables can be optimized.</li>
                    </ul>
                  </div>

                  <div className="cr-divider" />

                  <div className="cr-section">
                    <div className="cr-section-title cr-blue">
                      <span>💡</span> Suggestions
                    </div>
                    <ul className="cr-list">
                      <li>Add input validation for better reliability.</li>
                      <li>Consider using constants for fixed values.</li>
                      <li>Improve comments for complex logic.</li>
                    </ul>
                  </div>

                  <div className="cr-divider" />

                  <div className="cr-section">
                    <div className="cr-section-title cr-green">
                      <span>✅</span> Conclusion
                    </div>
                    <p className="cr-section-text">
                      Address the issues and warnings to make the code more robust.
                      Overall, good work!
                    </p>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
