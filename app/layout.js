import './globals.css'

export const metadata = {
  title: 'Realnest - Property Listing',
  description: 'Find your perfect property',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

