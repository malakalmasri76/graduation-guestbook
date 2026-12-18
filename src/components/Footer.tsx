import { Flourish } from './ui/Flourish'

const DESIGNER_URL = 'https://engmalak-portfolio.vercel.app/'

export function Footer() {
  return (
    <footer className="px-5 py-10 text-center">
      <Flourish/>
      <p className="mt-2 font-display text-[26px] font-semibold text-brown">Made with love, for a beautiful new beginning.</p>
      <p className="mt-1 text-sm text-muted">Thank you for being part of my journey.</p>

      <div className="mx-auto mt-8 w-fit border-t border-line/70 px-8 pt-4">
        <p className="text-sm text-muted">
          Designed &amp; built by{' '}
          <a
            href={DESIGNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-hand text-[22px] font-semibold text-brown underline-offset-4 hover:underline"
          >
            Malak Almasri<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  )
}