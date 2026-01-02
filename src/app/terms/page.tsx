import PolicyLayout from '@/components/PolicyLayout'

export const metadata = {
  title: 'Terms of Service - Negodom Kft.',
  description: 'Terms of Service for Negodom Kft. services including ClaimMore, KillerCatch, and MyBoards.',
}

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="January 2, 2025">
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">1. Agreement to Terms</h2>
        <p className="text-gray-300">
          By accessing or using services provided by Negodom Kft. (&quot;Company,&quot; &quot;we,&quot;
          &quot;our,&quot; or &quot;us&quot;), including ClaimMore, KillerCatch, and MyBoards, you agree
          to be bound by these Terms of Service. If you do not agree to these terms,
          do not use our services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">2. Description of Services</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>
            <strong>MyBoards:</strong> An AI intelligence platform for professional board
            members managing portfolios of 3-8 boards, featuring proactive monitoring,
            stakeholder profiling, coalition mapping, and vote prediction.
          </li>
          <li>
            <strong>ClaimMore:</strong> An AI-powered salary negotiation practice platform
            that lets you practice realistic conversations with immediate feedback,
            calibrated to your country&apos;s culture.
          </li>
          <li>
            <strong>KillerCatch:</strong> A true-crime whodunit game where you investigate
            cold cases through AI-powered conversations, building psychological profiles
            and solving cases based on real FBI files and court records.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">3. User Responsibilities</h2>
        <p className="text-gray-300 mb-4">You agree to:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Provide accurate information when creating an account</li>
          <li>Maintain the security of your account credentials</li>
          <li>Use our services only for lawful purposes</li>
          <li>Not attempt to reverse engineer, hack, or disrupt our services</li>
          <li>Not use our services to harm, harass, or defraud others</li>
          <li>Comply with all applicable laws and regulations</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">4. Payment Terms</h2>
        <p className="text-gray-300 mb-4">
          Payments are processed securely through Stripe. By making a purchase, you agree to:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Pay all applicable fees and taxes</li>
          <li>Provide valid payment information</li>
          <li>Authorize us to charge your payment method</li>
        </ul>
        <p className="text-gray-300 mt-4">
          Prices are displayed in Euros (EUR) and include applicable VAT for EU customers.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">5. Intellectual Property</h2>
        <p className="text-gray-300 mb-4">
          All content, features, and functionality of our services—including but not
          limited to text, graphics, logos, software, and AI models—are owned by
          Negodom Kft. or our licensors and protected by intellectual property laws.
        </p>
        <p className="text-gray-300">
          You retain ownership of content you create using our services. By using our
          services, you grant us a limited license to process your content as necessary
          to provide the service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">6. AI-Generated Content Disclaimer</h2>
        <p className="text-gray-300">
          Our services utilize artificial intelligence to generate content and responses.
          AI-generated content is provided for informational and educational purposes only.
          We do not guarantee the accuracy, completeness, or suitability of AI-generated
          content for any particular purpose. AI outputs should not be considered
          professional advice (legal, financial, medical, or otherwise).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">7. Limitation of Liability</h2>
        <p className="text-gray-300 mb-4">
          To the maximum extent permitted by law, Negodom Kft. shall not be liable for:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Indirect, incidental, or consequential damages</li>
          <li>Loss of profits, data, or business opportunities</li>
          <li>Damages resulting from your use or inability to use our services</li>
          <li>Actions or outcomes based on AI-generated content</li>
        </ul>
        <p className="text-gray-300 mt-4">
          Our total liability shall not exceed the amount you paid for the service
          in the 12 months preceding the claim.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">8. Service Availability</h2>
        <p className="text-gray-300">
          We strive to maintain service availability but do not guarantee uninterrupted
          access. We may modify, suspend, or discontinue services with reasonable notice.
          Scheduled maintenance will be communicated in advance when possible.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">9. Termination</h2>
        <p className="text-gray-300">
          We may terminate or suspend your access to our services immediately, without
          prior notice, for conduct that we believe violates these Terms or is harmful
          to other users, us, or third parties. You may terminate your account at any
          time by contacting us.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">10. Governing Law</h2>
        <p className="text-gray-300">
          These Terms shall be governed by and construed in accordance with the laws
          of Hungary. Any disputes arising from these Terms shall be subject to the
          exclusive jurisdiction of the courts of Hungary.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">11. Changes to Terms</h2>
        <p className="text-gray-300">
          We reserve the right to modify these Terms at any time. We will provide
          notice of significant changes via email or through our services. Continued
          use of our services after changes constitutes acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">12. Contact Us</h2>
        <p className="text-gray-300">
          For questions about these Terms, please contact us at:<br />
          <strong>Negodom Kft.</strong><br />
          Email: fbal.public@gmail.com<br />
          Address: HU-1118 Budapest, Menesi út 63.
        </p>
      </section>
    </PolicyLayout>
  )
}
