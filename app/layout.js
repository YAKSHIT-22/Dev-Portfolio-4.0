import './globals.css'

const title = 'Yakshit Garg — Creative Developer & AI Test Engineer'
const description = 'Selected web projects, design experiments and AI test automation work by Yakshit Garg, based in Hyderabad, India.'

export const metadata = {
  title,
  description,
  metadataBase: new URL('https://yakshit.vercel.app'),
  openGraph: { title, description, images: ['/art/summit.webp'] },
  icons: { icon: '/yg.svg' },
}

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
