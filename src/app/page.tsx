import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FloatingIllustration from '@/components/FloatingIllustration'
import HandDrawnUnderline from '@/components/HandDrawnUnderline'
import InteractiveCodeExample from '@/components/InteractiveCodeExample'
import SketchArrow from '@/components/SketchArrow'
import TelegramAnnouncementBar from '@/components/TelegramAnnouncementBar'
import {
  BeyondSchoolTerminalIcon,
  Class11NotebookIllustration,
  Class12SystemsIllustration,
  PlannedClockIcon,
  StartEmphasisStrokes,
} from '@/components/illustrations/NotebookIcons'
import {
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  YOUTUBE_URL,
} from '@/lib/site'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
    },
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      description: SITE_DESCRIPTION,
      sameAs: [YOUTUBE_URL],
      founder: {
        '@id': `${SITE_URL}/#person`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/images/rajnath-hero-illustrated.webp`,
      jobTitle: 'Computer Science Educator and YouTuber',
      sameAs: [YOUTUBE_URL],
      worksFor: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      <TelegramAnnouncementBar />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-5 pb-10 sm:px-6 sm:pt-6 sm:pb-12"
      >
        <section
          aria-labelledby="hero-heading"
          className="grid grid-cols-1 gap-y-5 rounded-md border border-border bg-surface px-6 pt-6 pb-0 sm:px-8 sm:pt-7 min-[900px]:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] min-[900px]:items-center min-[900px]:gap-6 min-[900px]:py-0 min-[900px]:pl-9 min-[900px]:pr-4"
        >
          <div className="min-w-0 min-[900px]:py-10">
            <h1
              id="hero-heading"
              className="text-[25px] font-extrabold leading-[1.12] tracking-tight text-primary sm:text-[32px] lg:text-[36px]"
            >
              <span className="block">Computer Science</span>
              <span className="mt-1 block">
                with{' '}
                <span className="relative inline-block whitespace-nowrap">
                  {AUTHOR_NAME}
                  <HandDrawnUnderline immediate className="mt-0.5" />
                </span>
              </span>
            </h1>

            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-secondary">
              Starting with CBSE Class 11 and 12 from YouTube, and building a
              clear place to learn Computer Science beyond school.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/school" className="cwr-primary group gap-2">
                <span>School</span>
                <SketchArrow />
              </Link>

              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cwr-secondary inline-flex min-h-[44px] items-center justify-center rounded-sm border border-control bg-surface px-4 text-sm font-semibold text-primary hover:bg-surface-alt"
              >
                Watch on YouTube
                <span
                  aria-hidden="true"
                  className="cwr-arrow-shift cwr-arrow-ne ml-1.5 inline-block"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="relative flex min-w-0 justify-center self-end pt-4 pb-0 min-[900px]:justify-end min-[900px]:pt-6">
            <div className="relative w-full max-w-[484px] min-[900px]:max-w-[560px]">
              <div className="cwr-tagline-enter absolute -top-2 right-[1%] z-10 sm:top-[2%] sm:right-[2%] min-[900px]:top-[1%] min-[900px]:right-[1%]">
                <div className="cwr-tagline-float flex flex-col items-center">
                  <p className="cwr-tagline-hover font-hand text-[17px] leading-none font-bold text-primary sm:text-[25px] min-[900px]:text-[24px] lg:text-[27px]">
                    Break That{' '}
                    <span className="cwr-loop-word relative inline-block">
                      <span className="cwr-loop-text inline-block">Loop.</span>
                      <svg
                        viewBox="0 0 80 12"
                        preserveAspectRatio="none"
                        fill="none"
                        aria-hidden="true"
                        focusable="false"
                        className="cwr-loop-highlight-svg pointer-events-none absolute -bottom-1 left-0 h-[6px] w-full sm:h-[8px]"
                      >
                        <path
                          pathLength={100}
                          d="M2 7.5C22 4.4 54 4.2 78 6.8"
                          stroke="var(--brand-saffron)"
                          strokeWidth="5.5"
                          strokeLinecap="round"
                          className="cwr-loop-highlight-stroke"
                        />
                      </svg>
                    </span>
                  </p>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none mt-1 inline-flex -translate-x-4 sm:-translate-x-6"
                  >
                    <svg
                      width="26"
                      height="24"
                      viewBox="0 0 28 26"
                      fill="none"
                      focusable="false"
                      className="cwr-tagline-arrow sm:h-[28px] sm:w-[30px] min-[900px]:h-[26px] min-[900px]:w-[28px]"
                    >
                      <path
                        pathLength={100}
                        d="M22 2C20 11 14 17 7 22"
                        stroke="var(--text-primary)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        className="cwr-arrow-stem"
                      />
                      <path
                        pathLength={100}
                        d="M7 15.5l-.5 7.2 7.1-1.6"
                        stroke="var(--text-primary)"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="cwr-arrow-head"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <FloatingIllustration parallax className="w-full">
                <Image
                  src="/images/rajnath-hero-illustrated.webp"
                  alt={AUTHOR_NAME}
                  width={1536}
                  height={1024}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 899px) min(100vw, 484px), (max-width: 1152px) 45vw, 560px"
                  className="block h-auto w-full object-contain object-bottom"
                />
              </FloatingIllustration>
            </div>
          </div>
        </section>

        <FloatingIllustration reveal className="mt-8">
          <section aria-labelledby="start-heading">
            <h2
              id="start-heading"
              className="text-[22px] font-bold leading-snug tracking-tight text-primary sm:text-[26px]"
            >
              Where to{' '}
              <span className="relative inline-block">
                start
                <StartEmphasisStrokes className="absolute -top-2.5 -right-5" />
                <HandDrawnUnderline className="mt-0.5 !h-[8px]" />
              </span>
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-secondary sm:text-[15px]">
              Choose your CBSE Computer Science class.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              <article className="cwr-path-card flex h-full flex-col justify-between gap-4 rounded-[16px] border border-border bg-surface p-6 min-[380px]:flex-row min-[380px]:items-center sm:p-7 lg:p-8">
                <div className="flex h-full min-w-0 flex-1 flex-col items-start">
                  <h3 className="text-xl font-bold tracking-tight text-primary sm:text-[22px]">
                    Class 11
                  </h3>
                  <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-secondary">
                    Learn Python basics with step-by-step examples.
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href="/school#class-11"
                      className="cwr-primary gap-2"
                    >
                      <span>Explore lessons</span>
                      <SketchArrow />
                    </Link>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-center self-center min-[380px]:w-[31%] min-[380px]:min-w-[100px] min-[380px]:max-w-[162px]">
                  <Class11NotebookIllustration className="h-auto w-[108px] min-[380px]:w-full" />
                </div>
              </article>

              <article className="cwr-path-card flex h-full flex-col justify-between gap-4 rounded-[16px] border border-border bg-surface p-6 min-[380px]:flex-row min-[380px]:items-center sm:p-7 lg:p-8">
                <div className="flex h-full min-w-0 flex-1 flex-col items-start">
                  <h3 className="text-xl font-bold tracking-tight text-primary sm:text-[22px]">
                    Class 12
                  </h3>
                  <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-secondary">
                    Explore Python, SQL and computer networks.
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href="/school#class-12"
                      className="cwr-primary gap-2"
                    >
                      <span>Explore lessons</span>
                      <SketchArrow />
                    </Link>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-center self-center min-[380px]:w-[31%] min-[380px]:min-w-[100px] min-[380px]:max-w-[162px]">
                  <Class12SystemsIllustration className="h-auto w-[108px] min-[380px]:w-full" />
                </div>
              </article>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-dashed border-border pt-5">
              <div className="flex min-w-0 items-start gap-3 sm:items-center">
                <BeyondSchoolTerminalIcon className="mt-0.5 text-secondary sm:mt-0" />
                <p className="text-sm leading-relaxed text-secondary">
                  <strong className="mr-2 font-semibold text-primary">
                    Beyond school
                  </strong>
                  <span>Programming, problem solving and core CS.</span>
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-secondary">
                <PlannedClockIcon />
                <span>Planned</span>
              </span>
            </div>
          </section>
        </FloatingIllustration>

        <FloatingIllustration reveal>
          <InteractiveCodeExample />
        </FloatingIllustration>
      </main>
    </>
  )
}
