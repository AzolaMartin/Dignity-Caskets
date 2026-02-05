import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ArrowLeft } from "lucide-react";
import ftcDocument from "@assets/0EE55CEC-01A8-4F37-94C6-CCF0DC7DD88E_1770327529248.png";

export default function FtcRights() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4" data-testid="button-back-home">
            <Link href="/" onClick={() => window.scrollTo(0, 0)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Know Your Funeral Rights</h1>
          <p className="text-xl text-slate-600">
            Federal Trade Commission protections for families
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img 
            src={ftcDocument} 
            alt="FTC Funeral Rights Document" 
            className="w-full h-auto"
            data-testid="img-ftc-document"
          />
        </div>

        <div className="text-center mt-8">
          <Button asChild size="lg" data-testid="button-browse-catalog">
            <Link href="/catalog" onClick={() => window.scrollTo(0, 0)}>
              Browse Our Catalog
            </Link>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
