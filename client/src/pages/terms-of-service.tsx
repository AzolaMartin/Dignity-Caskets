import Header from "@/components/header";
import Footer from "@/components/footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-slate max-w-none space-y-6">
            <p className="text-slate-600">
              <strong>Effective Date:</strong> January 6, 2026
            </p>

            <p className="text-slate-600">
              Welcome to Dignity Caskets ("we," "our," or "us"). By accessing or using our website and services, you agree to be bound by the following Terms & Conditions. Please read them carefully.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Use of Website</h2>
            <p className="text-slate-600">By using this website, you confirm that:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>You are at least 18 years old, or have legal authority to enter into this agreement</li>
              <li>You will use the website for lawful purposes only</li>
              <li>You will provide accurate and complete information when placing an order or submitting an inquiry</li>
            </ul>
            <p className="text-slate-600 mt-4">We reserve the right to refuse service to anyone for any reason permitted by law.</p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Product Information</h2>
            <p className="text-slate-600">
              Dignity Caskets provides caskets sourced from trusted manufacturers and delivered directly to the funeral home selected by the customer.
            </p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Product images are representative and may vary slightly in appearance due to manufacturing or display differences</li>
              <li>All descriptions are provided in good faith and are subject to availability</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Pricing & Payment</h2>
            <p className="text-slate-600">All prices listed on our website are in U.S. dollars unless otherwise stated.</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Payments are securely processed through Stripe, a third-party payment processor</li>
              <li>Dignity Caskets does not store or have access to full payment card details</li>
              <li>Prices are subject to change without notice</li>
            </ul>
            <p className="text-slate-600 mt-4">
              By submitting payment, you authorize Stripe to process your transaction in accordance with their terms and security standards.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Order Acceptance & Fulfillment</h2>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Orders are not considered final until payment is successfully processed</li>
              <li>Delivery is made directly to the funeral home provided by the customer</li>
              <li>Customers are responsible for ensuring funeral home details are accurate</li>
            </ul>
            <p className="text-slate-600 mt-4">
              We are not responsible for delays caused by incorrect information, funeral home scheduling, or circumstances beyond our control.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Refunds, Cancellations & Returns</h2>
            <p className="text-slate-600">Due to the nature of funeral merchandise:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Orders may be eligible for cancellation only before shipment</li>
              <li>Once a casket has shipped or been delivered to a funeral home, orders are typically non-refundable</li>
              <li>Any approved refunds will be processed back to the original payment method via Stripe</li>
            </ul>
            <p className="text-slate-600 mt-4">
              If an item arrives damaged or incorrect, please contact us immediately so we can work toward a resolution.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Shipping & Delivery</h2>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Shipping timelines vary based on location, product availability, and funeral home coordination</li>
              <li>Delivery is made directly to the funeral home specified at checkout</li>
              <li>Risk of loss transfers upon delivery to the funeral home</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-slate-600">To the fullest extent permitted by law, Dignity Caskets shall not be liable for:</p>
            <ul className="list-disc list-inside text-slate-600 space-y-1">
              <li>Indirect, incidental, or consequential damages</li>
              <li>Delays caused by third parties, manufacturers, carriers, or funeral homes</li>
              <li>Emotional distress or damages beyond the purchase price of the product</li>
            </ul>
            <p className="text-slate-600 mt-4">Our total liability shall not exceed the amount paid for the product.</p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Intellectual Property</h2>
            <p className="text-slate-600">
              All website content, including text, images, logos, and design, is the property of Dignity Caskets and may not be copied, reproduced, or used without written permission.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Third-Party Services</h2>
            <p className="text-slate-600">
              Our website may rely on third-party services, including Stripe, hosting providers, and analytics tools. We are not responsible for the practices or policies of these third parties.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Privacy</h2>
            <p className="text-slate-600">
              Your use of this website is also governed by our Privacy Policy, which explains how we collect and protect your information.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Governing Law</h2>
            <p className="text-slate-600">
              These Terms & Conditions are governed by and construed in accordance with the laws of the state in which Dignity Caskets operates, without regard to conflict of law principles.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Changes to These Terms</h2>
            <p className="text-slate-600">
              We reserve the right to update these Terms & Conditions at any time. Updates will be posted on this page with a revised effective date.
            </p>

            <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contact Information</h2>
            <p className="text-slate-600">
              If you have any questions regarding these Terms & Conditions, please contact us:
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
