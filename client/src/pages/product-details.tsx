import { useState } from "react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useProduct } from "@/hooks/use-products";
import { ArrowLeft, Heart, Truck, Shield, Star, CreditCard, Plus, Minus } from "lucide-react";

const silverCasketImages = [
  "/attached_assets/Gemini_Generated_Image_hhrm4mhhrm4mhhrm_1770342959522.png",
  "/attached_assets/Gemini_Generated_Image_rkk3ahrkk3ahrkk3_(1)_1770343736634.png",
  "/attached_assets/Gemini_Generated_Image_rkk3ahrkk3ahrkk3_1770343747156.png",
  "/attached_assets/Gemini_Generated_Image_66xyg466xyg466xy_1770343727182.png",
];

const whiteCasketImages = [
  "/attached_assets/Spartan_White__15939_1765086467013.jpg",
  "/attached_assets/unknown_1769916376108.jpeg",
  "/attached_assets/unknown_1769916376109.jpeg",
];

const blueCasketImages = [
  "/attached_assets/Gemini_Generated_Image_d6z1nhd6z1nhd6z1_1770339784608.png",
  "/attached_assets/Gemini_Generated_Image_gjhantgjhantgjha_1770339798526.jpeg",
  "/attached_assets/Gemini_Generated_Image_gjhantgjhantgjha_1770339798545.jpeg",
  "/attached_assets/Gemini_Generated_Image_gjhantgjhantgjha_1770339856413.jpeg",
];

const blackCasketImages = [
  "/attached_assets/Gemini_Generated_Image_ia80fia80fia80fi_1770344697551.png",
  "/attached_assets/Gemini_Generated_Image_ifngjgifngjgifng_1769999610535.jpeg",
  "/attached_assets/Gemini_Generated_Image_ifngjgifngjgifng_1769999610551.jpeg",
  "/attached_assets/Gemini_Generated_Image_ifngjgifngjgifng_1769999610552.jpeg",
];

const copperCasketImages = [
  "/attached_assets/Gemini_Generated_Image_oiue2zoiue2zoiue_1770339990082.png",
  "/attached_assets/Gemini_Generated_Image_mzklyrmzklyrmzkl_1770340004470.jpeg",
  "/attached_assets/Gemini_Generated_Image_mzklyrmzklyrmzkl_1770340004488.jpeg",
  "/attached_assets/Gemini_Generated_Image_mzklyrmzklyrmzkl_1770340004489.jpeg",
];

const whiteRoseCasketImages = [
  "/attached_assets/Gemini_Generated_Image_ybgeylybgeylybge_1770342539531.png",
  "/attached_assets/Gemini_Generated_Image_z0vykqz0vykqz0vy_(1)_1770001341229.jpeg",
  "/attached_assets/Gemini_Generated_Image_z0vykqz0vykqz0vy_(1)_1770001354409.jpeg",
  "/attached_assets/Gemini_Generated_Image_z0vykqz0vykqz0vy_(1)_1770001370259.jpeg",
];

const colorMeanings: Record<string, { name: string; description: string }> = {
  silver: {
    name: "Silver",
    description: "Represents dignity, elegance, and sophistication. A timeless choice that conveys respect and honor.",
  },
  white: {
    name: "White",
    description: "Symbolizes purity, peace, and innocence. Often chosen for those who lived a life of faith and virtue.",
  },
  black: {
    name: "Black",
    description: "Represents formality, strength, and respect. A classic choice that conveys solemnity and reverence.",
  },
  copper: {
    name: "Copper",
    description: "Symbolizes timelessness and warmth. These earth tones represent stability and enduring love.",
  },
  blue: {
    name: "Blue",
    description: "Represents serenity and tranquility. Often chosen to honor veterans or those who served their community.",
  },
};

function getColorMeaning(productName: string): { name: string; description: string } | null {
  const nameLower = productName.toLowerCase();
  if (nameLower.includes("silver")) return colorMeanings.silver;
  if (nameLower.includes("white")) return colorMeanings.white;
  if (nameLower.includes("black")) return colorMeanings.black;
  if (nameLower.includes("copper")) return colorMeanings.copper;
  if (nameLower.includes("blue")) return colorMeanings.blue;
  return null;
}

export default function ProductDetails() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const { data: product, isLoading, error } = useProduct(productId);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const isSilverCasket = product?.name?.toLowerCase().includes("silver");
  const isWhiteCasket = product?.name?.toLowerCase() === "white";
  const isWhiteRoseCasket = product?.name?.toLowerCase().includes("white-rose");
  const isBlueCasket = product?.name?.toLowerCase().includes("blue");
  const isBlackCasket = product?.name?.toLowerCase() === "black";
  const isCopperCasket = product?.name?.toLowerCase().includes("copper");
  const hasGallery = isSilverCasket || isWhiteCasket || isWhiteRoseCasket || isBlueCasket || isBlackCasket || isCopperCasket;
  const displayImages = isSilverCasket 
    ? silverCasketImages 
    : isWhiteCasket 
      ? whiteCasketImages 
      : isWhiteRoseCasket
        ? whiteRoseCasketImages
        : isBlueCasket
          ? blueCasketImages
          : isBlackCasket
            ? blackCasketImages
            : isCopperCasket
              ? copperCasketImages
              : (product ? [product.imageUrl] : []);
  const currentImage = displayImages[selectedImageIndex] || product?.imageUrl;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-32 mb-8" />
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="h-96 bg-slate-200 rounded-xl" />
              <div className="space-y-4">
                <div className="h-8 bg-slate-200 rounded" />
                <div className="h-6 bg-slate-200 rounded w-3/4" />
                <div className="h-20 bg-slate-200 rounded" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card>
            <CardContent className="p-12 text-center">
              <h1 className="text-2xl font-bold text-slate-800 mb-4">Product Not Found</h1>
              <p className="text-slate-600 mb-8">The product you're looking for doesn't exist.</p>
              <Button asChild>
                <Link href="/catalog">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Catalog
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const price = parseFloat(product.price);
  const originalPrice = parseFloat(product.originalPrice);
  const savings = Math.round(((originalPrice - price) / originalPrice) * 100);
  const totalSavings = originalPrice - price;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/catalog">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Catalog
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <img 
              src={currentImage} 
              alt={product.name}
              className="w-full rounded-xl shadow-lg"
            />
            
            {/* Image Thumbnails Gallery */}
            {hasGallery && displayImages.length > 1 && (
              <div className="flex gap-3 mt-4">
                {displayImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? "border-primary ring-2 ring-primary/30" 
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            
            {/* Did You Know Section */}
            <Card className="mt-8 border-l-4 border-l-primary">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-slate-800 mb-2">Did You Know?</h4>
                <p className="text-slate-600">
                  The casket is typically the most expensive item besides the plot. The most commonly selected caskets sell for between $5,000 and $9,000. We provide the same caskets for 50-70% less.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-4">
              <Badge variant="secondary" className="mb-2">
                {product.category === 'metal' ? 'Metal Casket' : 'Wood Casket'}
              </Badge>
              <h1 className="text-4xl font-bold text-slate-800 mb-2">{product.name}</h1>
              <p className="text-xl text-slate-600">{product.description}</p>
            </div>

            {/* Pricing */}
            <div className="bg-white p-6 rounded-xl border mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-3xl font-bold text-primary">${price.toLocaleString()}</span>
                  <span className="text-xl text-slate-500 line-through ml-3">${originalPrice.toLocaleString()}</span>
                </div>
                <Badge className="bg-primary/10 text-primary text-lg px-3 py-1">
                  {savings}% Off
                </Badge>
              </div>
              <div className="text-lg font-semibold text-primary">
                You save: $3,150
              </div>
            </div>

            {/* Product Specifications */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-slate-600">Material:</span>
                    <span className="ml-2 font-medium">{product.material}</span>
                  </div>
                  <div>
                    <span className="text-slate-600">Category:</span>
                    <span className="ml-2 font-medium capitalize">{product.category}</span>
                  </div>
                  <div>
                    <span className="text-slate-600">Type:</span>
                    <span className="ml-2 font-medium">Non-Gasket</span>
                  </div>
                </div>
                <div className="border-t pt-4 space-y-2">
                  <p className="text-slate-700 font-medium">Fits Standard Burial Vaults</p>
                  <div className="text-slate-600">
                    <p>INTERIOR - 78" Length x 23" Width</p>
                    <p>EXTERIOR - 83" Length x 28.5" Width x 23.5" Height</p>
                    <p>WEIGHT - 200 Pounds</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Color Meaning */}
            {getColorMeaning(product.name) && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Color Meaning</h3>
                  <p className="text-slate-600">{getColorMeaning(product.name)?.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Quantity Selector */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-2xl font-semibold text-slate-800 w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-increase-quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 mb-8">
              <Button 
                asChild 
                size="lg" 
                className="w-full"
                data-testid="button-buy-now"
              >
                <Link 
                  href={`/checkout?productId=${product.id}&quantity=${quantity}`}
                  onClick={() => {
                    if (typeof window.gtag === 'function') {
                      window.gtag('event', 'begin_checkout', {
                        currency: 'USD',
                        value: price * quantity,
                        items: [{
                          item_name: product.name,
                          item_id: product.id.toString(),
                          price: price,
                          quantity: quantity,
                        }],
                      });
                    }
                  }}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Buy Now - ${(price * quantity).toLocaleString()}
                </Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-slate-800">Shipping</span>
                <span className="text-xs text-slate-600">Quick Delivery</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-slate-800">Quality</span>
                <Link href="/ftc-rights" onClick={() => window.scrollTo(0, 0)} className="text-xs text-primary hover:underline">FTC Compliant</Link>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-slate-800">Feedback</span>
                <span className="text-xs text-slate-600">5-Star Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <section className="mt-16">
          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Why Choose This Casket?</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Premium construction with attention to detail
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Available in multiple color options
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Meets all industry standards and regulations
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Includes all necessary hardware and components
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Personalization options available
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Delivery & Support</h3>
                <div className="space-y-4 text-slate-600">
                  <p>
                    We provide white-glove delivery service directly to your chosen funeral home. Our experienced team ensures careful handling and timely arrival.
                  </p>
                  <Separator />
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Included Services:</h4>
                    <ul className="space-y-1">
                      <li>• Professional delivery and setup</li>
                      <li>• Quality inspection upon arrival</li>
                      <li>• 24/7 customer support</li>
                      <li>• Satisfaction guarantee</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
