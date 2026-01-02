interface PolicyLayoutProps {
  title: string
  lastUpdated: string
  children: React.ReactNode
}

export default function PolicyLayout({ title, lastUpdated, children }: PolicyLayoutProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {lastUpdated}</p>
      <div className="prose prose-invert prose-gray max-w-none">
        {children}
      </div>
    </div>
  )
}
