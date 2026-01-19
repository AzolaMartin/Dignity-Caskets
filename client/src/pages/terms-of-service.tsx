import Header from "@/components/header";
import Footer from "@/components/footer";
import termsImage from "@assets/0EE55CEC-01A8-4F37-94C6-CCF0DC7DD88E_1768842511119.png";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <img 
            src={termsImage} 
            alt="Terms & Conditions" 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
