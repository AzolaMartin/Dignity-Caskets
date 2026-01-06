import { Heart } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6 text-slate-400 mr-2" />
              <h4 className="text-2xl font-bold">Dignity Caskets</h4>
            </div>
            <p className="text-slate-300">
              Providing dignified, affordable memorial products to families during their time of need.
            </p>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Products</h5>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/catalog" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Casket Catalog</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Customization Options</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#colors" className="hover:text-white transition-colors">Color Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Delivery Information</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Customer Service</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/our-story" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/mission-vision" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Mission & Vision</Link></li>
              <li><Link href="/privacy-policy" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" onClick={() => window.scrollTo(0, 0)} className="hover:text-white transition-colors">Terms of Service</Link></li>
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
