import { Link } from "wouter";
import logoImage from "@assets/IMG_8442_1767723644311.png";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img src={logoImage} alt="Dignity Caskets" className="h-10" />
              <span className="text-2xl font-bold text-white ml-2">Dignity Caskets</span>
            </div>
            <p className="text-slate-300">
              Providing dignified, affordable memorial products to families during their time of need.
            </p>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Products</h5>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/catalog" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Casket Catalog</Link></li>
              <li><Link href="/customization" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Customization Options</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#colors" className="hover:text-white transition-colors">Color Guide</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event("open-chatbot")); }} className="hover:text-white transition-colors cursor-pointer">Customer Service</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/our-story" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/mission-vision" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Mission & Vision</Link></li>
              <li><Link href="/privacy-policy" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; 2024 Dignity Caskets. All rights reserved. Serving families with dignity and respect.</p>
        </div>
      </div>
    </footer>
  );
}
