'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, Plane, User, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/packages', label: 'Packages' },
  { href: '/planner', label: 'Trip Planner' },
  { href: '/reviews', label: 'Reviews' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentUser, logout } = useAuth()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-primary-600 font-bold text-xl">
            <Plane className="w-6 h-6" />
            <span>WanderVista</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary-600',
                  pathname === link.href ? 'text-primary-600' : 'text-gray-600'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                <Link href="/dashboard" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors">
                  <User className="w-4 h-4" />
                  {currentUser.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-red-500 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link href="/auth/register" className="bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  Register
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2 rounded-md text-gray-600" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                'block py-2 text-sm font-medium transition-colors hover:text-primary-600',
                pathname === link.href ? 'text-primary-600' : 'text-gray-600'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100">
            {currentUser ? (
              <>
                <Link href="/dashboard" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-gray-700">{currentUser.name}</Link>
                <button onClick={() => { handleLogout(); setOpen(false) }} className="block py-2 text-sm font-medium text-red-500">Logout</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-gray-600">Login</Link>
                <Link href="/auth/register" onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-primary-600">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
