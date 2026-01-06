import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ShoppingCart, ArrowLeft } from "lucide-react";

export default function Cart() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-8">Your Cart</h1>

        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-10 w-10 text-slate-400" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Your cart is empty</h2>
            <p className="text-slate-600 mb-8">
              Browse our collection of quality caskets and add items to your cart.
            </p>
            <Button asChild size="lg">
              <Link href="/catalog" onClick={() => window.scrollTo(0, 0)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Browse Catalog
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
