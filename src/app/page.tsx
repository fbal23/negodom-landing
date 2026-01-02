import ProductCard from '@/components/ProductCard'

const products = [
  {
    name: 'MyBoards',
    tagline: 'AI intelligence platform for professional board members.',
    description:
      'Designed for professionals managing portfolios of 3-8 boards. Unlike generic AI assistants, MyBoards.ai proactively monitors, analyzes, and alerts you to critical developments across all your boards—while maintaining ultra-private workspaces for sensitive intelligence you cannot share in official portals. Upload meeting transcripts, minutes, and email threads to automatically build comprehensive stakeholder profiles. Get coalition mapping and vote prediction for important decisions like CEO succession, M&A, and strategic pivots. Spend less time analyzing voting patterns and more time building winning negotiation strategies.',
    status: 'coming-soon' as const,
    url: 'https://myboards.ai',
  },
  {
    name: 'ClaimMore',
    tagline: 'AI-powered salary negotiation practice for European professionals.',
    description:
      'Most people wing it when asking for more money. ClaimMore lets you practice with an AI that pushes back like a real manager—so nothing catches you off guard. In 20 minutes, input your situation (job offer, raise, promotion), practice a realistic conversation calibrated to your country\'s culture, and get immediate feedback on your performance. Learn through experience, not theory. Grounded in 30 years of successful high-stakes negotiation practice and teaching. Supports 11 European countries including UK, Germany, Netherlands, France, Spain, Italy, Denmark, Sweden, and Norway.',
    pricing: '€29 Practice Tier | €99 Master Tier',
    status: 'live' as const,
    url: 'https://claimmore.ai',
  },
  {
    name: 'KillerCatch',
    tagline: 'A true-crime whodunit where you investigate and profile criminal minds.',
    description:
      'Assume the role of an investigative journalist pursuing cold cases through live AI-powered conversations. Build psychological profiles, form hypotheses, and predict criminal behavior in 45-60 minute true-crime sessions via chatbot platforms. Each case features AI characters with their own knowledge, secrets, and psychology—they engage you in lively conversation, sometimes cooperating, sometimes protecting their interests, sometimes trying to mislead you. You parachute into a complex web of relationships where curiosity, empathy, and systemic thinking help you find the killer and understand their motivations. All cases are based on real investigations from FBI files, court records, and news reports—carefully rebuilt and sanitized.',
    status: 'coming-soon' as const,
    url: 'https://killercatch.ai',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Master the Art of Negotiation
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            Every conversation is a negotiation. Whether you&apos;re asking for a raise,
            navigating boardroom dynamics, or reading between the lines—success comes
            from understanding people and communicating with confidence.
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We build AI-powered tools that help you practice, prepare, and grow.
            Sharpen your skills in a safe environment, learn to read psychological cues,
            and walk into any high-stakes conversation ready.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Our Products</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-gray-800/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">About Negodom Kft.</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            We believe we negotiate all day—and every negotiation can be turned into
            an opportunity to expand the pie, creating value for both parties.
            Collaboration and trust are basic values that, when combined with negotiation
            disciplines, can change the world.
          </p>
          <p className="text-gray-400 leading-relaxed mb-4">
            Negotiation isn&apos;t just a business skill—it&apos;s a life skill. From your
            first job offer to the boardroom, from understanding what people really mean
            to knowing when someone&apos;s bluffing, interviewing somebody who wants to hide
            something, great communicators are made through practice.
          </p>
          <p className="text-gray-400 leading-relaxed">
            We combine AI technology with proven methodologies to create safe spaces
            where you can learn the Harvard negotiation framework, practice difficult
            conversations, sharpen your psychological intuition, and build the confidence
            to advocate for yourself. Our tools are designed for everyone ready to grow,
            or just having fun...
          </p>
        </div>
      </section>
    </div>
  )
}
