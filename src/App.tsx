import { useEffect, useState } from 'react'
import type { Entry } from './types'
import { fetchApprovedMessages } from './lib/messages'
import { Hero } from './components/Hero'
import { Guestbook } from './components/Guestbook'
import { MessageForm } from './components/MessageForm'
import { Memories } from './components/Memories'
import { Footer } from './components/Footer'
import { Preloader } from './components/Preloader'

export default function App() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [jumpKey, setJumpKey] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetchApprovedMessages()
      .then(list => { if (!cancelled) setEntries(list) })
      .catch(console.error)
    return () => { cancelled = true }
  }, [])

  function readNewNote() {
    setJumpKey(key => key + 1)
    document.getElementById('guestbook')?.scrollIntoView()
    document.getElementById('guestbook-title')?.focus({ preventScroll: true })
  }

  if (!loaded) {
    return <Preloader onComplete={() => setLoaded(true)} />
  }

  return (
    <div id="cover" className="min-h-screen overflow-clip">
      <main>
        <Hero/>
        <Guestbook entries={entries} jumpKey={jumpKey}/>
        <MessageForm onSent={entry => setEntries(current => [...current, entry])} onRead={readNewNote}/>
        <Memories/>
      </main>
      <Footer/>
    </div>
  )
}