interface ProductCardProps {
  name: string
  tagline: string
  description: string
  pricing?: string
  status?: 'live' | 'coming-soon'
  url: string
}

export default function ProductCard({
  name,
  tagline,
  description,
  pricing,
  status = 'live',
  url,
}: ProductCardProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">{name}</h3>
        {status === 'coming-soon' ? (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded">
            Coming Soon
          </span>
        ) : (
          <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">
            Live
          </span>
        )}
      </div>

      <p className="text-blue-400 font-medium mb-3">{tagline}</p>

      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {description}
      </p>

      {pricing && (
        <p className="text-sm text-gray-300 mb-4">
          <span className="font-medium">Pricing:</span> {pricing}
        </p>
      )}

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 text-sm font-medium ${
          status === 'coming-soon'
            ? 'text-gray-500 cursor-not-allowed'
            : 'text-blue-400 hover:text-blue-300'
        }`}
      >
        {status === 'coming-soon' ? 'Coming Soon' : 'Visit Site'}
        {status === 'live' && (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        )}
      </a>
    </div>
  )
}
