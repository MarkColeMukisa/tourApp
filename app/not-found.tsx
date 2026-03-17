import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-extrabold text-primary-200">404</p>
      <h1 className="text-3xl font-bold text-gray-900 mt-4">Page not found</h1>
      <p className="text-gray-500 mt-2 mb-8">The page you're looking for doesn't exist.</p>
      <Link href="/" className="bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors">
        Go Home
      </Link>
    </div>
  )
}
