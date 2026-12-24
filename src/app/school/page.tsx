import type { Metadata } from 'next'
import Link from 'next/link'
import FloatingIllustration from '@/components/FloatingIllustration'
import SketchArrow from '@/components/SketchArrow'
import { OpenTextbookCodeIcon } from '@/components/illustrations/NotebookIcons'
import { AUTHOR_NAME, SITE_NAME, SITE_URL, YOUTUBE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'School: CBSE Class 11 and 12 Computer Science',
  description:
    'School Computer Science section on CSwithRajnath for CBSE Class 11 and Class 12 students, taught by Rajnath Prasad.',
  alternates: {
    canonical: '/school',
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'School',
      item: `${SITE_URL}/school`,
    },
  ],
}

const SCHOOL_CLASSES = [
  {
    id: 'class-11',
    grade: 'CBSE Class 11',
    title: 'Class 11 Computer Science',
    summary:
      'Foundational programming logic, Python basics, and core computer systems. Lessons to be planned next.',
  },
  {
    id: 'class-12',
    grade: 'CBSE Class 12',
    title: 'Class 12 Computer Science',
    summary:
      'Functions, file handling, data structures, SQL, and computer networks. Lessons to be planned next.',
  },
] as const

export default function SchoolPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <main
        id="main-content"
        className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6"
      >
        <Link
          href="/"
          className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-link underline underline-offset-4"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </Link>

        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
              School
            </h1>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-secondary sm:text-base">
              CBSE Class 11 and 12 Computer Science on{' '}
              <strong className="font-semibold text-primary">
                {SITE_NAME}
              </strong>
              . We are planning the lessons, notes, and practice structure to
              add here next.
            </p>
          </div>

          <OpenTextbookCodeIcon className="cwr-illustration-tilt hidden sm:block" />
        </header>

        <FloatingIllustration reveal>
          <section aria-labelledby="classes-heading">
            <h2
              id="classes-heading"
              className="text-base font-bold tracking-tight text-primary sm:text-lg"
            >
              CBSE classes
            </h2>

            <div className="mt-3 divide-y divide-border rounded-md border border-border bg-surface">
              {SCHOOL_CLASSES.map((item) => (
                <div
                  key={item.grade}
                  id={item.id}
                  className="scroll-mt-8 p-5 sm:px-6"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    {item.grade}
                  </p>
                  <h3 className="mt-1 text-base font-bold tracking-tight text-primary sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[70ch] text-xs leading-relaxed text-secondary sm:text-sm">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cwr-primary group gap-2"
              >
                <span>Watch {AUTHOR_NAME} on YouTube</span>
                <SketchArrow />
              </a>
            </div>
          </section>
        </FloatingIllustration>
      </main>
    </>
  )
}
