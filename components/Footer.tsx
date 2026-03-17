import Link from 'next/link'
import { Plane, Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <Plane className="w-5 h-5 text-primary-400" />
              WanderVista
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover the world with curated travel experiences. Your adventure starts here.
            </p>
            <div className="flex gap-3 mt-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-primary-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              {[['Destinations', '/destinations'], ['Tour Packages', '/packages'], ['Trip Planner', '/planner'], ['Reviews', '/reviews']].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm">
              {[['Login', '/auth/login'], ['Register', '/auth/register'], ['Dashboard', '/dashboard']].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">Get travel inspiration in your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 bg-gray-800 text-sm text-white placeholder-gray-500 px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-primary-500"
              />
              <button className="p-2 bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
                <Mail className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} WanderVista. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
