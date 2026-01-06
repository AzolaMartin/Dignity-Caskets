import Header from "@/components/header";
import Footer from "@/components/footer";

export default function MissionVision() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-12">Mission & Vision</h1>
          
          <div className="prose prose-slate max-w-none space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Our Mission</h2>
              
              <p className="text-slate-600 text-lg">
                Our mission is to provide families with dignified, high-quality caskets at fair and transparent prices—so no family has to choose between honoring a loved one and protecting their financial well-being.
              </p>

              <p className="text-slate-600 text-lg">
                We exist to bring clarity, compassion, and choice to a moment often marked by grief and urgency. By working directly with trusted manufacturers and delivering to the funeral home of your choice, we remove unnecessary markups while preserving the care, craftsmanship, and respect every farewell deserves.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Our Vision</h2>
              
              <p className="text-slate-600 text-lg">
                Our vision is a funeral industry where dignity is never conditional, transparency is standard, and families are empowered—not pressured—during one of life's most meaningful moments.
              </p>

              <p className="text-slate-600 text-lg">
                We strive to redefine how families experience end-of-life decisions by setting a higher standard for honesty, affordability, and respect. Through education, advocacy, and thoughtful service, Dignity Caskets aims to be a trusted partner for families seeking peace of mind, fairness, and dignity in remembrance.
              </p>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
