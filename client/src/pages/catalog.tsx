import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import { useProducts } from "@/hooks/use-products";

export default function Catalog() {
  const { data: products, isLoading } = useProducts();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Our Casket Collection</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Choose from our extensive collection of high-quality metal caskets, all at 50-70% off funeral home prices
          </p>
        </div>

        <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-xl p-5 mb-10 text-center">
          <p className="text-lg font-semibold text-slate-800">
            Flexible payments available with Klarna, Affirm & Afterpay — as low as $463 today!
          </p>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-slate-200 animate-pulse" />
                <CardContent className="p-6">
                  <div className="h-4 bg-slate-200 rounded animate-pulse mb-2" />
                  <div className="h-3 bg-slate-200 rounded animate-pulse mb-4" />
                  <div className="h-6 bg-slate-200 rounded animate-pulse mb-4" />
                  <div className="h-10 bg-slate-200 rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.filter((product) => product.id !== 7).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-slate-600">No products found in this category.</p>
          </div>
        )}

        {/* Info Section */}
        <section className="mt-16 bg-white rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Quality Guarantee</h3>
              <p className="text-slate-600 mb-4">
                All our caskets meet or exceed industry standards for quality and craftsmanship. We work directly with manufacturers to bring you the same caskets sold by funeral homes at a fraction of the cost.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li>• Premium materials and construction</li>
                <li>• Available in multiple colors and finishes</li>
                <li>• Personalization and engraving options</li>
                <li>• Satisfaction guarantee</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Delivery Information</h3>
              <p className="text-slate-600 mb-4">
                We provide fast, reliable delivery throughout the continental United States. Our experienced logistics team ensures your casket arrives safely and on time.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li>• Next-day delivery available</li>
                <li>• Direct delivery to funeral homes</li>
                <li>• Professional handling and care</li>
                <li>• Tracking provided for all shipments</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
