import Link from 'next/link'
import { LightningBoltIcon } from '@/components/illustrations/NotebookIcons'

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-start justify-center px-4 py-8 sm:px-6"
    >
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary">
        <span>404</span>
        <span>·</span>
        <LightningBoltIcon className="h-4 w-4" />
        <span>Break That Loop.</span>
      </p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-[70ch] text-base leading-7 text-secondary">
        That page does not exist yet on CSwithRajnath. Head back to the
        homepage or open School.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href="/" className="cwr-primary">
          Back to home
        </Link>
        <Link
          href="/school"
          className="cwr-secondary inline-flex min-h-[44px] items-center justify-center rounded-sm border border-control bg-surface px-4 text-sm font-semibold text-primary hover:bg-surface-alt"
        >
          Open School
        </Link>
      </div>
    </main>
  )
}
