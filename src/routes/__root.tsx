import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'
import { CustomCursor } from '@/components/CustomCursor'

const FAVICON_DATA_URI =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><style>circle,path{stroke:%23141210}@media(prefers-color-scheme:dark){circle,path{stroke:%23EEEAE1}}</style><circle cx='50' cy='50' r='45' fill='none' stroke-width='4'/><g transform='scale(0.68) translate(23.5,23.5)' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' fill='none'><path d='M20 30H50'/><path d='M20 50H50'/><path d='M20 70H50'/><path d='M50 30V70M50 30L70 50M70 50L90 30V70'/></g></svg>"

const SITE_TITLE = 'Emmanuel Nwosu — What not to trust'
const SITE_DESCRIPTION =
  'Emmanuel Nwosu, software engineer in Lagos. A record of engineering decisions: what I weighed, what I threw away, and what it cost.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: SITE_TITLE },
      { name: 'description', content: SITE_DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Emmanuel Nwosu' },
      { property: 'og:title', content: SITE_TITLE },
      { property: 'og:description', content: SITE_DESCRIPTION },
      { property: 'og:image', content: '/og-image.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: SITE_TITLE },
      { name: 'twitter:description', content: SITE_DESCRIPTION },
      { name: 'twitter:image', content: '/og-image.png' },
    ],
    links: [
      { rel: 'icon', href: FAVICON_DATA_URI },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <Outlet />
    </>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
