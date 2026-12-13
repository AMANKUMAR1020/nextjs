'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import './style.css'


export default function Layout({ children }) {

  const Pathname = usePathname()
  return (
    <html lang="en">
    <body>
    <div>
        <p>About layout</p>
        {
        Pathname !== '/about/student' ?
        <nav className='nav-manu'>
            <ul className='nav-manu'><Link href="/about">About Main</Link></ul>

            <ul className='nav-manu'><Link href="/about/collage">Collage About</Link></ul>

            <ul className='nav-manu'><Link href="/about/student">Student Main</Link></ul>
        </nav>
        :
        null
        }
    </div>
    {children}
    </body>      
    </html>
  )
}
