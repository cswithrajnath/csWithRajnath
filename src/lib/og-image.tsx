import { ImageResponse } from 'next/og'
import { AUTHOR_NAME, SITE_NAME } from '@/lib/site'

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
}

export const OG_IMAGE_ALT = `${SITE_NAME}: Computer Science by ${AUTHOR_NAME}`

/** Renders the shared 1200x630 Open Graph and Twitter social preview card. */
export function createBrandSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#12151F',
          color: '#FFFAEE',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="106 117 256 256"
            width="84"
            height="84"
          >
            <circle cx="138" cy="247" r="24" fill="#FFBE18" />
            <path
              d="M157 170l68 68q7 7 0 14l-68 68"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="50"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M254 170l68 68q7 7 0 14l-68 68"
              fill="none"
              stroke="#FF772C"
              strokeWidth="50"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '26px',
              fontWeight: 600,
              color: '#FFFAEE',
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="#FFBB0B"
            >
              <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />
            </svg>
            <span>Break That Loop.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '68px',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            <span>CSwith</span>
            <span style={{ color: '#FFBE18' }}>Rajnath</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '28px',
              lineHeight: 1.4,
              color: '#C2C5D1',
            }}
          >
            {`Computer Science by ${AUTHOR_NAME}. CBSE Class 11, Class 12, and beyond.`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #3A4153',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#C2C5D1',
          }}
        >
          <span>cswithrajnath.in</span>
          <span style={{ color: '#FFBE18' }}>youtube.com/rajnathprasad</span>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  )
}
