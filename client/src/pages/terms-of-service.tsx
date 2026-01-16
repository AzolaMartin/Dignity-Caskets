import Header from "@/components/header";
import Footer from "@/components/footer";
import termsImage from "@assets/ABFF9291-4E3A-4B80-99E5-4A3EAA2EBAE3_1768595860661.png";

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
