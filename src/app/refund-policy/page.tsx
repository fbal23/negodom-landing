import PolicyLayout from '@/components/PolicyLayout'

export const metadata = {
  title: 'Refund Policy - Negodom Kft.',
  description: 'Refund and cancellation policy for Negodom Kft. digital services.',
}

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy" lastUpdated="January 2, 2025">
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Overview</h2>
        <p className="text-gray-300">
          At Negodom Kft., we want you to be satisfied with our digital services.
          This policy explains when and how you can request a refund for purchases
          made through our platforms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Digital Products and Services</h2>
        <p className="text-gray-300 mb-4">
          Our products (ClaimMore, KillerCatch, MyBoards) are digital services delivered
          immediately upon purchase. As per EU consumer rights regulations for digital content:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>
            <strong>14-Day Right of Withdrawal:</strong> You may request a full refund
            within 14 days of purchase if you have not accessed or used the service.
          </li>
          <li>
            <strong>After Use:</strong> Once you begin using the service (e.g., start
            a practice session, access premium features), the right of withdrawal
            may be waived as the digital content has been delivered.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Subscription Cancellation</h2>
        <p className="text-gray-300 mb-4">For subscription-based services:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>You may cancel your subscription at any time through your account settings</li>
          <li>Cancellation takes effect at the end of the current billing period</li>
          <li>No refunds are provided for partial billing periods after cancellation</li>
          <li>You retain access to the service until the end of your paid period</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Eligible Refund Requests</h2>
        <p className="text-gray-300 mb-4">
          We will consider refund requests in the following circumstances:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Technical issues that prevent you from accessing the service</li>
          <li>Duplicate charges or billing errors</li>
          <li>Service not delivered as described</li>
          <li>Request made within 14 days and service not yet used</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Non-Refundable Situations</h2>
        <p className="text-gray-300 mb-4">Refunds are generally not provided when:</p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>You have already used the service (completed sessions, accessed features)</li>
          <li>More than 14 days have passed since purchase</li>
          <li>Your account was terminated due to Terms of Service violations</li>
          <li>You simply changed your mind after using the service</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">How to Request a Refund</h2>
        <p className="text-gray-300 mb-4">To request a refund:</p>
        <ol className="list-decimal list-inside text-gray-300 space-y-2">
          <li>Send an email to our support address (below)</li>
          <li>Include your account email and purchase details</li>
          <li>Explain the reason for your refund request</li>
          <li>We will respond within 5 business days</li>
        </ol>
        <p className="text-gray-300 mt-4">
          Approved refunds are processed to the original payment method within
          5-10 business days.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-4">Chargebacks</h2>
        <p className="text-gray-300">
          Before initiating a chargeback with your bank or credit card company,
          please contact us directly. We are committed to resolving issues fairly
          and efficiently. Unjustified chargebacks may result in account suspension.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Contact Us</h2>
        <p className="text-gray-300">
          For refund requests or questions, please contact us at:<br />
          <strong>Negodom Kft.</strong><br />
          Email: fbal.public@gmail.com<br />
          Address: HU-1118 Budapest, Menesi út 63.
        </p>
      </section>
    </PolicyLayout>
  )
}
