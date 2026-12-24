import { Suspense } from 'react'
import { CSwithRajnathLogo } from './CSwithRajnathLogo'
import { Navbar } from './Navbar'

/** Minimal sticky navbar wrapped in Suspense for static pre-rendering. */
export default function SiteHeader() {
  return (
    <Suspense
      fallback={
        <header className="cwr-header">
          <div className="cwr-bar">
            <CSwithRajnathLogo href="/" />
          </div>
        </header>
      }
    >
      <Navbar user={null} />
    </Suspense>
  )
}
