import PolicyLayout from '@/components/PolicyLayout'

export const metadata = {
  title: 'Contact - Negodom Kft.',
  description: 'Contact information for Negodom Kft.',
}

export default function Contact() {
  return (
    <PolicyLayout title="Contact Us" lastUpdated="January 2, 2025">
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Company Information</h2>
        <div className="text-gray-300 space-y-2">
          <p><strong>Company Name:</strong> Negodom Kft.</p>
          <p><strong>Country:</strong> Hungary</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Contact Details</h2>
        <div className="text-gray-300 space-y-2">
          <p><strong>Email:</strong> fbal.public@gmail.com</p>
          <p><strong>Registered Address:</strong> HU-1118 Budapest, Menesi út 63.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Response Time</h2>
        <p className="text-gray-300">
          We aim to respond to all inquiries within 5 business days.
          For urgent matters related to billing or account access, please include
          &quot;URGENT&quot; in your email subject line.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Support Topics</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li><strong>Technical Support:</strong> Issues with accessing or using our services</li>
          <li><strong>Billing:</strong> Payment questions, invoices, refund requests</li>
          <li><strong>Account:</strong> Account access, data requests, deletion requests</li>
          <li><strong>Feedback:</strong> Suggestions for improving our services</li>
          <li><strong>Partnerships:</strong> Business collaboration inquiries</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Our Products</h2>
        <div className="space-y-4 text-gray-300">
          <div>
            <p><strong>MyBoards</strong></p>
            <p className="text-sm text-gray-400">
              AI intelligence platform for professional board members
            </p>
            <a href="https://myboards.ai" className="text-blue-400 hover:text-blue-300 text-sm">
              myboards.ai
            </a>
          </div>
          <div>
            <p><strong>ClaimMore</strong></p>
            <p className="text-sm text-gray-400">
              AI-powered salary negotiation practice with cultural calibration
            </p>
            <a href="https://claimmore.ai" className="text-blue-400 hover:text-blue-300 text-sm">
              claimmore.ai
            </a>
          </div>
          <div>
            <p><strong>KillerCatch</strong></p>
            <p className="text-sm text-gray-400">
              True-crime whodunit investigation game
            </p>
            <a href="https://killercatch.ai" className="text-blue-400 hover:text-blue-300 text-sm">
              killercatch.ai
            </a>
          </div>
        </div>
      </section>
    </PolicyLayout>
  )
}
