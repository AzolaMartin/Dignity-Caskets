import Header from "@/components/header";
import Footer from "@/components/footer";

export default function OurStory() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-8">Our Story</h1>
          
          <div className="prose prose-slate max-w-none space-y-6">
            <p className="text-xl text-slate-700 font-medium italic">
              Dignity should never come with an impossible price tag.
            </p>

            <p className="text-slate-600">
              Dignity Caskets was created from a simple but powerful belief: families deserve the freedom to honor their loved ones with respect, beauty, and care—without being burdened by unnecessary financial pressure during one of life's most difficult moments.
            </p>

            <p className="text-slate-600">
              For generations, caskets have often been one of the most expensive parts of a funeral, frequently marked up far beyond their true cost. In moments of grief, many families are left with limited options and little time to explore alternatives. We saw that reality and knew it could be different.
            </p>

            <p className="text-slate-600">
              Dignity Caskets exists to restore choice, transparency, and peace of mind. We work directly with trusted manufacturers—the same ones used by funeral homes—to offer high-quality caskets at significantly lower prices. By removing excessive markups and delivering directly to the funeral home of your choice, we help families save thousands without compromising quality or dignity.
            </p>

            <p className="text-slate-600">
              Our role is not to replace funeral homes, but to support families. We respect the sacred nature of remembrance and believe every farewell should reflect love, not financial strain. Every casket we offer is selected with care, crafted to honor a life, and priced with integrity.
            </p>

            <p className="text-slate-600">
              At Dignity Caskets, we stand for clarity during confusion, fairness during vulnerability, and dignity above all else.
            </p>

            <p className="text-slate-700 font-medium italic">
              Because honoring a life should never feel like a transaction—it should feel like a tribute.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
