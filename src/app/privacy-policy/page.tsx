import PolicyLayout from '@/components/PolicyLayout'

export const metadata = {
  title: 'Privacy Policy - Negodom Kft.',
  description: 'Privacy Policy for Negodom Kft. services including ClaimMore, KillerCatch, and MyBoards.',
}

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="January 2, 2025">
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">1. Introduction</h2>
        <p className="text-gray-300 mb-4">
          Negodom Kft. (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
          This Privacy Policy explains how we collect, use, disclose, and safeguard your
          information when you use our services, including ClaimMore, KillerCatch, and MyBoards.
        </p>
        <p className="text-gray-300">
          We are a company registered in Hungary and comply with the General Data Protection
          Regulation (GDPR) and applicable Hungarian data protection laws.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">2. Information We Collect</h2>
        <h3 className="text-lg font-medium text-white mb-2">Information You Provide</h3>
        <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1">
          <li>Account information (email address)</li>
          <li>Payment information (processed securely by Stripe)</li>
          <li>Usage metadata (session duration, frequency of use); content is only occasionally collected and always anonymized for development purposes</li>
          <li>Communications with us (support requests, feedback)</li>
        </ul>

        <h3 className="text-lg font-medium text-white mb-2">Automatically Collected Information</h3>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Device information (browser type, operating system)</li>
          <li>Usage data (pages visited, features used)</li>
          <li>IP address and approximate location</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
        <p className="text-gray-300 mb-4">We use collected information to:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Provide and maintain our services</li>
          <li>Process payments and prevent fraud</li>
          <li>Improve and personalize user experience</li>
          <li>Communicate with you about updates and offers</li>
          <li>Comply with legal obligations</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">4. Third-Party Services</h2>
        <p className="text-gray-300 mb-4">We use the following third-party services:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Stripe:</strong> Payment processing (PCI-DSS compliant)</li>
          <li><strong>Anthropic:</strong> AI processing for ClaimMore and KillerCatch</li>
          <li><strong>Vercel:</strong> Website hosting</li>
          <li><strong>Analytics:</strong> Anonymous usage statistics</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">5. Data Storage and Security</h2>
        <p className="text-gray-300 mb-4">
          Your data is stored securely using industry-standard encryption. We retain your
          data only as long as necessary to provide our services or as required by law.
        </p>
        <p className="text-gray-300">
          For MyBoards: All document processing happens locally on your device. Your
          board documents are never uploaded to our servers.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">6. Your Rights (GDPR)</h2>
        <p className="text-gray-300 mb-4">Under GDPR, you have the right to:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Access:</strong> Request a copy of your personal data</li>
          <li><strong>Rectification:</strong> Correct inaccurate personal data</li>
          <li><strong>Erasure:</strong> Request deletion of your personal data</li>
          <li><strong>Portability:</strong> Receive your data in a portable format</li>
          <li><strong>Object:</strong> Object to certain processing of your data</li>
          <li><strong>Withdraw Consent:</strong> Withdraw consent at any time</li>
        </ul>
        <p className="text-gray-300 mt-4">
          To exercise these rights, contact us at the email address below.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">7. Cookies</h2>
        <p className="text-gray-300">
          We use essential cookies to enable core functionality. We may use analytics
          cookies to understand how visitors interact with our services. You can control
          cookie preferences through your browser settings.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">8. Children&apos;s Privacy</h2>
        <p className="text-gray-300">
          Our services are not intended for individuals under 18 years of age. We do not
          knowingly collect personal information from children.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">9. Changes to This Policy</h2>
        <p className="text-gray-300">
          We may update this Privacy Policy periodically. We will notify you of significant
          changes by email or through our services. Your continued use of our services after
          changes constitutes acceptance of the updated policy.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">10. Contact Us</h2>
        <p className="text-gray-300">
          For privacy-related inquiries, please contact us at:<br />
          <strong>Negodom Kft.</strong><br />
          Email: fbal.public@gmail.com<br />
          Address: HU-1118 Budapest, Menesi út 63.
        </p>
      </section>
    </PolicyLayout>
  )
}
