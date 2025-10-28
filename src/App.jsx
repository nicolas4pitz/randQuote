import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState({ text: '', author: '' })
  const [loading, setLoading] = useState(false)

  const fetchQuote = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://api.api-ninjas.com/v2/quotes', {
        headers: {
          'X-Api-Key': import.meta.env.VITE_API_KEY
        }
      })
      const data = await response.json()
      if (data && data.length > 0) {
        setQuote({
          text: data[0].quote,
          author: data[0].author
        })
      }
    } catch (error) {
      console.error('Error fetching quote:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  const tweetQuote = () => {
    const tweetText = `"${quote.text}" - ${quote.author}`
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`
  }

  return (
    <div className="app-container">
      <div id="quote-box">
        <div className="quote-content">
          <p id="text">
            {loading ? 'Loading...' : `"${quote.text}"`}
          </p>
          <p id="author">
            {loading ? '' : ` ${quote.author}`}
          </p>
        </div>
        <div className="buttons">
          <a
            id="tweet-quote"
            href={tweetQuote()}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            Tweet
          </a>
          <button id="new-quote" onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
