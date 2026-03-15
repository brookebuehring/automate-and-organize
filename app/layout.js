import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'Automate & Organize',
  description: 'Smart home inventory for busy moms 🌿',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  )
}