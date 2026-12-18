import { useState, type FormEvent } from 'react'
import type { Entry } from '../types'
import { submitMessage } from '../lib/messages'
import { Icon } from './ui/Icon'
import { field, primary, secondary } from '../lib/classes'

const stickers = [
  { mark: '♡', label: 'Heart' },
  { mark: '✧', label: 'Star' },
  { mark: '❀', label: 'Flower' },
  { mark: '✦', label: 'Sparkle' },
]

type Props = { onSent: (entry: Entry) => void; onRead: () => void }

export function MessageForm({ onSent, onRead }: Props) {
  const [mark, setMark] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    if (String(data.get('website') ?? '')) { setSent(true); return }

    const name = String(data.get('name')).trim()
    const message = String(data.get('message')).trim()
    if (!name || !message) { setError('Please enter your name and a message.'); return }

    setSending(true)
    setError('')
    try {
      const entry = await submitMessage({ name, message, mark })
      onSent(entry)
      setSent(true)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again in a moment.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="write" className="scroll-mt-5 px-5 py-18 sm:py-24">
      <div className="paper relative mx-auto max-w-[670px] rounded-[3px] border border-[#cfbda0] px-5 py-9 shadow-[0_12px_35px_#795a3820] sm:px-13 sm:py-12">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-4 bg-[#d9bd8b]/60"/>
        {sent ? (
          <div className="py-8 text-center">
            <span className="mx-auto mb-3 flex w-fit text-brown"><Icon name="heart" size={42}/></span>
            <h2 tabIndex={-1} ref={node => node?.focus({ preventScroll: true })} className="font-display text-4xl font-semibold text-brown sm:text-5xl">Your message is now part of my story ♡</h2>
            <p className="mx-auto mt-3 max-w-sm text-base text-muted">Your note has been added to the guestbook. Thank you for being part of my journey.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button className={primary} onClick={onRead}>Read your note</button>
              <button className={secondary} onClick={() => { setSent(false); setMark('') }}>Write another</button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-7 text-center">
              
              <h2 className="mt-1 font-display text-4xl font-semibold text-brown sm:text-5xl">Write a Message</h2>
              <p className="mt-2 text-base text-muted">A favorite memory, a wish, or a few words for the road ahead.</p>
            </div>
            <form className="space-y-5" onSubmit={submit}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-0 opacity-0"/>
              <label className="block text-sm font-semibold text-brown">Your Name
                <input dir="auto" className={field} name="name" autoComplete="name" required maxLength={60} placeholder="How should I sign your note?"/>
              </label>
              <label className="block text-sm font-semibold text-brown">Your Message
                <textarea dir="auto" className={`${field} min-h-32 resize-y font-hand text-[24px]`} name="message" required maxLength={600} placeholder="Dear Dr. Farah…"/>
              </label>
              <fieldset>
                <legend className="mb-1 text-sm font-semibold text-brown">Add a sticker <span className="font-normal">(optional)</span></legend>
                <div className="flex gap-1">
                  {stickers.map(sticker => (
                    <button key={sticker.mark} type="button" aria-label={sticker.label} aria-pressed={mark === sticker.mark} onClick={() => setMark(mark === sticker.mark ? '' : sticker.mark)} className="grid size-11 place-items-center rounded-sm border border-line font-display text-2xl text-brown aria-pressed:border-brown aria-pressed:bg-[#e6d6bd] hover:bg-[#ecdfce]">
                      {sticker.mark}
                    </button>
                  ))}
                </div>
              </fieldset>
              {error && <p role="alert" className="text-sm font-semibold text-brown">{error}</p>}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <button className={`${primary} disabled:opacity-60`} disabled={sending}>
                  <Icon name="heart" size={17}/> {sending ? 'Sending…' : 'Send Your Love'}
                </button>
                
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  )
}