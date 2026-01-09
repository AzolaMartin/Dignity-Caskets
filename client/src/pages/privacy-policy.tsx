import Header from "@/components/header";
import Footer from "@/components/footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-slate max-w-none space-y-6">
            <p className="text-slate-600">
              <strong>Effective Date:</strong> January 6, 2026
            </p>

            <p className="text-slate-600">
              Dignity Caskets ("we," "our," or "us") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, protect, and disclose your information when you visit our website or interact with our services.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Information We Collect</h2>
            <p className="text-slate-600">We may collect the following types of information:</p>

            <h3 className="text-xl font-semibold text-slate-800 mt-6 mb-3">Personal Information</h3>
            <p className="text-slate-600">Information you voluntarily provide, including but not limited to:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Shipping or delivery details</li>
              <li>Funeral home information</li>
              <li>Payment or billing details (processed securely through third-party providers)</li>
            </ul>

            <h3 className="text-xl font-semibold text-slate-800 mt-6 mb-3">Automatically Collected Information</h3>
            <p className="text-slate-600">When you visit our website, we may automatically collect:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>IP address</li>
              <li>Browser type</li>
              <li>Device information</li>
              <li>Pages visited and time spent on the site</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-slate-600">We use the information we collect to:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Process orders and deliver caskets to the funeral home of your choice</li>
              <li>Communicate with you regarding inquiries, orders, or support requests</li>
              <li>Improve our website, services, and customer experience</li>
              <li>Comply with legal and regulatory obligations</li>
              <li>Prevent fraud and ensure security</li>
            </ul>
            <p className="text-slate-600 font-semibold mt-4">We do not sell or rent your personal information.</p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Payment Processing</h2>
            <p className="text-slate-600">
              All payments are handled by trusted third-party payment processors. Dignity Caskets does not store or have access to your full payment card details.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Sharing of Information</h2>
            <p className="text-slate-600">We may share your information only when necessary:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>With funeral homes or logistics providers to fulfill your order</li>
              <li>With service providers who assist us in operating our website (e.g., hosting, payment processing)</li>
              <li>When required by law or to protect our legal rights</li>
            </ul>
            <p className="text-slate-600 mt-4">All third parties are required to keep your information confidential.</p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cookies & Tracking Technologies</h2>
            <p className="text-slate-600">We may use cookies to:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Improve website functionality</li>
              <li>Understand website traffic and usage patterns</li>
            </ul>
            <p className="text-slate-600 mt-4">
              You can disable cookies through your browser settings, though some site features may not function properly.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Data Security</h2>
            <p className="text-slate-600">
              We take reasonable administrative, technical, and physical measures to protect your personal information from unauthorized access, disclosure, or misuse. However, no method of transmission over the internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Your Rights & Choices</h2>
            <p className="text-slate-600">Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Request access to your personal information</li>
              <li>Request correction or deletion of your data</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="text-slate-600 mt-4">To exercise these rights, contact us using the information below.</p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Children's Privacy</h2>
            <p className="text-slate-600">
              Dignity Caskets does not knowingly collect personal information from individuals under the age of 18.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Third-Party Links</h2>
            <p className="text-slate-600">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Changes to This Policy</h2>
            <p className="text-slate-600">
              We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised effective date.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contact Us</h2>
            <p className="text-slate-600">
              If you have any questions about this Privacy Policy or how we handle your information, please contact us:
            </p>
            <div className="text-slate-600 mt-4">
              <p className="font-semibold">Dignity Caskets</p>
              <p>Email: <a href="mailto:dignitycaskets1@gmail.com" className="hover:underline">dignitycaskets1@gmail.com</a></p>
              <p>Phone: <a href="tel:+13232503909" className="hover:underline">(323) 250-3909</a></p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
