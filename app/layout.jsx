import './globals.css'
import { Inter } from 'next/font/google'
import ThemeProvider from '../components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: '3D Developer Portfolio - Transform Your Ideas into Reality',
  description: 'Full-Stack Developer specializing in Next.js, React, Three.js, and modern web technologies. Create immersive 3D web experiences with cutting-edge development.',
  keywords: 'Next.js, React, Three.js, Full-Stack Developer, Web Development, 3D Web, Portfolio',
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    title: '3D Developer Portfolio',
    description: 'Full-Stack Developer specializing in modern web technologies',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: '3D Developer Portfolio',
    description: 'Full-Stack Developer specializing in modern web technologies',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
