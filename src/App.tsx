import { useEffect, useState } from 'react'
import './index.css'

function App() {
  const [status, setStatus] = useState('Loading...')
  const [printed, setPrinted] = useState(false)

  useEffect(() => {
    if (printed) return

    // Small delay to ensure the DOM is fully rendered before printing
    const timer = setTimeout(() => {
      setStatus('Printing...')
      window.print()
      setPrinted(true)
      setStatus('Print sent')
    }, 500)

    return () => clearTimeout(timer)
  }, [printed])

  const now = new Date().toLocaleString()

  return (
    <>
      <div className="screen-status">{status}</div>

      {/* Page 1 */}
      <div className="print-page">
        <div className="test-page-title">Test Page 1</div>
        <div className="test-page-subtitle">Auto Print Kiosk — Alignment Test</div>
        <div className="test-grid">
          <div className="test-grid-item">Top Left</div>
          <div className="test-grid-item">Top Right</div>
          <div className="test-grid-item">Bottom Left</div>
          <div className="test-grid-item">Bottom Right</div>
        </div>
        <div className="test-page-footer">
          Printed: {now} | Page 1 of 2
        </div>
      </div>

      {/* Page 2 */}
      <div className="print-page">
        <div className="test-page-title">Test Page 2</div>
        <div className="test-page-subtitle">Auto Print Kiosk — Content Test</div>
        <div style={{ fontSize: '16px', lineHeight: 1.8, maxWidth: '500px', textAlign: 'center' }}>
          <p>This is the second test page.</p>
          <p style={{ marginTop: '16px' }}>
            If you can read this, the auto-print kiosk is working correctly.
            Both pages should print without any user interaction when Chrome
            is launched in kiosk mode.
          </p>
          <p style={{ marginTop: '32px', fontFamily: 'monospace', fontSize: '14px' }}>
            ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz<br />
            0123456789 !@#$%^&*()
          </p>
        </div>
        <div className="test-page-footer">
          Printed: {now} | Page 2 of 2
        </div>
      </div>
    </>
  )
}

export default App
