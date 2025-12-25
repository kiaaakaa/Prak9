'use client'

// src/app/ClientLayout.jsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function ClientLayout({ children }) {
  const pathname = usePathname()
  
  return (
    <>
      <nav className="p-4 bg-white shadow-md flex gap-4">
        <Link 
          href="/" 
          className={`font-bold ${
            pathname === '/' 
              ? 'text-blue-600' 
              : 'text-gray-700 hover:text-blue-500'
          }`}
        >
          Home
        </Link>
        <Link 
          href="/blog"
          className={`${
            pathname.startsWith('/blog') 
              ? 'text-blue-600 font-bold' 
              : 'text-gray-700 hover:text-blue-500'
          }`}
        >
          Blog
        </Link>
        <Link 
          href="/about"
          className={`${
            pathname === '/about' 
              ? 'text-blue-600 font-bold' 
              : 'text-gray-700 hover:text-blue-500'
          }`}
        >
          About
        </Link>
      </nav>

      <main className="container mx-auto p-4">
        {children}
      </main>
    </>
  )
}