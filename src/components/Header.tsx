import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-800">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white hover:text-gray-300">
          Negodom Kft.
        </Link>
        <div className="flex gap-6 text-sm">
          <Link href="/#products" className="text-gray-400 hover:text-white">
            Products
          </Link>
          <Link href="/contact" className="text-gray-400 hover:text-white">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  )
}
