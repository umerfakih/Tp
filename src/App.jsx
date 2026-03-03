import { useState } from 'react'
import './index.css'

const GIFTS = [
  { id: 'collagen', label: 'Collagen Glow Set' },
  { id: 'foundation', label: 'Soft Matte Foundation' },
  { id: 'chocolate', label: 'Chocolate Love Bowl' },
  { id: 'attar', label: 'Attar Perfume' },
]

// Endpoint for wishes (ngrok tunnel to your Node server)
const WEBHOOK_URL =
  'https://5b5d-2401-4900-c317-49a3-8972-3d73-dfcb-36.ngrok.io/wish'

function App() {
  const [hasStarted, setHasStarted] = useState(false)
  const [selectedGift, setSelectedGift] = useState(null)
  const [customWish, setCustomWish] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)
  const [showPopup, setShowPopup] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedGift && !customWish.trim()) return

    const selectedGiftLabel =
      GIFTS.find((g) => g.id === selectedGift)?.label || null

    setSending(true)
    setError(null)

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'any',
        },
        body: JSON.stringify({
          giftId: selectedGift,
          giftLabel: selectedGiftLabel,
          customWish: customWish.trim() || null,
        }),
      })

      if (!res.ok) {
        throw new Error('Request failed')
      }

      setSubmitted(true)
      if (selectedGift) {
        setShowPopup(true)
      }
    } catch (err) {
      setError('Could not send this automatically. Please tell Umer directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="sana-page">
      <div className="sana-orbit"></div>
      <div className="sana-orbit sana-orbit--two"></div>

      <main className="sana-card">
        {!hasStarted ? (
          <section className="sana-intro">
            <p className="sana-tag">for my favourite human</p>
            <h1 className="sana-heading">
              Sana, can I try
              <br />
              to make you smile again?
            </h1>
            <p className="sana-copy">
              I know you&apos;re upset, and that matters to me. Take a small
              breath, stay here with me for a moment, and let me pamper you a
              little.
            </p>
            <button
              className="sana-button"
              onClick={() => setHasStarted(true)}
            >
              Start my little happiness ritual
            </button>
            <p className="sana-note">
              (No pressure, no overthinking. Just you, me, and some cute treats.)
            </p>
          </section>
        ) : (
          <section className="sana-wishlist">
            <p className="sana-tag">Sana&apos;s wish list</p>
            <h2 className="sana-subheading">
              Choose what would make you feel
              <span> a little softer today</span>.
            </h2>

            <div className="sana-gifts-grid">
              {GIFTS.map((gift) => (
                <button
                  key={gift.id}
                  type="button"
                  className={`sana-gift-card ${
                    selectedGift === gift.id ? 'sana-gift-card--active' : ''
                  }`}
                  onClick={() => setSelectedGift(gift.id)}
                >
                  <span className="sana-gift-pill">option</span>
                  <span className="sana-gift-label">{gift.label}</span>
                  {selectedGift === gift.id && (
                    <span className="sana-gift-selected">picked by you ✨</span>
                  )}
                </button>
              ))}
            </div>

            {selectedGift && (
              <p className="sana-all-note">
                Honestly, even if you pick just one, in my head it&apos;s
                already: congratulations, I&apos;m trying to get you all of
                these anyway.
              </p>
            )}

            <form className="sana-form" onSubmit={handleSubmit}>
              <button
                className="sana-button sana-button--ghost"
                type="submit"
                disabled={sending || !selectedGift}
              >
                {sending ? 'Sending…' : 'Send this to Umer'}
              </button>

              {error && !submitted && <p className="sana-error">{error}</p>}
            </form>

            <p className="sana-footer">
              No matter what you pick, one thing stays the same: you&apos;re
              my favourite, and I&apos;m not going anywhere.
            </p>
          </section>
        )}
      </main>

      {showPopup && selectedGift && (
        <div className="sana-modal-backdrop" onClick={() => setShowPopup(false)}>
          <div
            className="sana-modal"
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            <h3 className="sana-modal-title">for Sana only</h3>
            <p className="sana-modal-text">
              Got it. I&apos;ll get you all of it, my love.
            </p>
            <button
              type="button"
              className="sana-button sana-button--ghost sana-modal-button"
              onClick={() => setShowPopup(false)}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
