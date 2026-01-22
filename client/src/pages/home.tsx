import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import { useProducts } from "@/hooks/use-products";
import { Search, GraduationCap, DollarSign, Truck, Heart, Star, Shield } from "lucide-react";

const colorGuide = [
  {
    name: "Silver/Gray",
    description: "Represents dignity, elegance, and sophistication. A timeless choice that conveys respect and honor.",
    color: "bg-gray-400",
  },
  {
    name: "White",
    description: "Symbolizes purity, peace, and innocence. Often chosen for those who lived a life of faith and virtue.",
    color: "bg-white border-2 border-slate-300",
  },
  {
    name: "Black",
    description: "Represents formality, strength, and respect. A classic choice that conveys solemnity and reverence.",
    color: "bg-black",
  },
  {
    name: "Bronze/Copper",
    description: "Symbolizes timelessness and warmth. These earth tones represent stability and enduring love.",
    color: "bg-amber-800",
  },
  {
    name: "Blue Tones",
    description: "Represents serenity and tranquility. Often chosen to honor veterans or those who served their community.",
    color: "bg-blue-900",
  },
];

const testimonials = [
  {
    text: "During our most difficult time, Dignity Caskets provided exactly what we needed at a price we could afford. The quality was exceptional and delivery was prompt.",
    author: "Sarah M., Phoenix AZ",
    rating: 5,
  },
  {
    text: "We saved over $3,000 compared to what the funeral home quoted us. The casket was beautiful and arrived exactly when promised. Highly recommend.",
    author: "Robert K., Denver CO",
    rating: 5,
  },
  {
    text: "The customer service was compassionate and understanding. They guided us through the process with care and respect. Thank you for making a difficult time easier.",
    author: "Maria L., Austin TX",
    rating: 5,
  },
  {
    text: "I was hesitant about ordering a casket online, but Dignity Caskets made the entire process seamless. The casket was stunning and arrived two days before the service. Our family is so grateful.",
    author: "James T., Detroit MI",
    rating: 5,
  },
  {
    text: "Exceptional quality at an unbeatable price. The funeral home staff even commented on how beautiful the casket was. Thank you for helping us honor our grandmother with dignity.",
    author: "Angela R., Brooklyn NY",
    rating: 5,
  },
];

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.filter(product => product.featured) || [];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-white">
        <div className="relative bg-gradient-to-br from-slate-100 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
                  Dignified, Affordable Memorial Caskets
                </h2>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  Save thousands on a dignified casket—without compromising quality. Crafted by the same manufacturers trusted by local funeral homes and delivered directly to the funeral home of your choice.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg">
                    <Link href="/catalog">
                      <Search className="h-4 w-4 mr-2" />
                      Browse Catalog
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="lg:pl-8">
                <img 
                  src="/attached_assets/H1893__15080_1767726204106.webp" 
                  alt="Elegant memorial casket display" 
                  className="rounded-xl shadow-lg w-full h-auto" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Why Choose Dignity Caskets?</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We offer high quality caskets at affordable prices with fast delivery and compassionate service.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-3">50-70% Savings</h4>
                <p className="text-slate-600">
                  Save thousands compared to funeral home prices. Same quality caskets at a fraction of the cost.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-3">Priority Shipping</h4>
                <p className="text-slate-600">
                  Fast, reliable delivery to any funeral home within the continental United States.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-3">Compassionate Service</h4>
                <p className="text-slate-600">
                  Transparent pricing and caring support during your family's time of need.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-3">FTC Compliant</h4>
                <p className="text-slate-600">
                  All caskets are <Link href="/ftc-rights" onClick={() => window.scrollTo(0, 0)} className="text-primary hover:underline">FTC</Link> compliant, ensuring your rights and protections are fully upheld.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-800 mb-6">The Truth About Funeral Industry Pricing</h3>
              <div className="space-y-4 text-slate-600">
                <p>
                  Our company was founded by a former funeral home director who recognized the growing corruption and lack of regulation in the funeral industry during the late 1980s and early 1990s.
                </p>
                <p>
                  Major corporations began purchasing family-owned funeral homes for profit, charging markups of <strong className="text-slate-800">500-600%</strong> while earning about a 30% commission on your funeral.
                </p>
                <p>
                  Since 2020, the funeral industry has exceeded <strong className="text-slate-800">$70 billion</strong> in annual revenue. For a traditional burial, the average cost ranges from $7,500 to $15,000.
                </p>
                <p>
                  Our mission is to provide affordable, dignified, and high-quality casket options to families during their time of need. We believe that honoring a loved one should not come with financial hardship.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <img 
                src="/attached_assets/ChatGPT_Image_Jan_6,_2026,_02_07_20_PM_1767726548435.png" 
                alt="Average Funeral and Casket Costs infographic" 
                className="rounded-xl shadow-lg w-full h-auto" 
              />
              
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">Average Savings Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Funeral Home Price</span>
                      <span className="text-lg font-semibold text-red-600">$4,999.99</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Our Price</span>
                      <span className="text-lg font-semibold text-green-600">$1,849.99</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between items-center">
                      <span className="font-semibold text-slate-800">Your Savings</span>
                      <span className="text-xl font-bold text-green-600">$3,150</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Featured Caskets</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover our most popular selections, trusted by thousands of families
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="w-full h-48 bg-slate-200 animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-slate-200 rounded animate-pulse mb-2" />
                    <div className="h-3 bg-slate-200 rounded animate-pulse mb-4" />
                    <div className="h-6 bg-slate-200 rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/catalog" onClick={() => window.scrollTo(0, 0)}>
                View Complete Catalog
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Color Guide */}
      <section id="colors" className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Color Guide & Symbolism</h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Understanding the meaning behind casket colors to help you make the right choice
            </p>
          </div>

          {/* Top row - 3 colors */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {colorGuide.slice(0, 3).map((color, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${color.color} rounded-full mb-4`}></div>
                  <h4 className="text-xl font-semibold text-slate-800 mb-3">{color.name}</h4>
                  <p className="text-slate-600">{color.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          {/* Bottom row - 2 colors centered */}
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {colorGuide.slice(3, 5).map((color, index) => (
              <Card key={index + 3}>
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${color.color} rounded-full mb-4`}></div>
                  <h4 className="text-xl font-semibold text-slate-800 mb-3">{color.name}</h4>
                  <p className="text-slate-600">{color.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">What Families Say</h3>
            <p className="text-xl text-slate-600">
              Trusted by thousands of families during their time of need
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-slate-50">
                <CardContent className="p-6">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-4">"{testimonial.text}"</p>
                  <div className="font-medium text-slate-800">- {testimonial.author}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" data-testid="button-more-feedback">
              <Link href="/feedback" onClick={() => window.scrollTo(0, 0)}>
                More Feedback
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Contact Us</h3>
            <p className="text-xl text-slate-600">
              We're here to help during this difficult time
            </p>
          </div>
          
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <h5 className="font-semibold text-slate-800 mb-1">Phone Support</h5>
                  <p className="text-slate-600 text-sm mb-1">Available 24/7</p>
                  <a href="tel:+13232503909" className="text-primary font-medium hover:underline">(323) 250-3909</a>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <h5 className="font-semibold text-slate-800 mb-1">Email Support</h5>
                  <p className="text-slate-600 text-sm mb-1">Response within 2 hours</p>
                  <a href="mailto:dignitycaskets1@gmail.com" className="text-primary font-medium hover:underline">dignitycaskets1@gmail.com</a>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <h5 className="font-semibold text-slate-800 mb-1">Delivery Coverage</h5>
                  <p className="text-slate-600 text-sm mb-1">Continental United States</p>
                  <p className="text-primary font-medium">Quick delivery options available</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Custom Circumstances Section */}
          <Card>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-slate-800 mb-2">Custom Sizing Available</h4>
                <p className="text-slate-600">
                  For custom circumstances, we offer oversized caskets to ensure a dignified fit. 
                  Enter the measurements below and we'll help you find the right option.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Height
                    </label>
                    <div className="flex">
                      <input 
                        type="number" 
                        placeholder="5" 
                        className="w-full px-3 py-2 border border-slate-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                        data-testid="input-height-feet"
                      />
                      <span className="px-3 py-2 bg-slate-100 border border-l-0 border-slate-300 text-slate-600">ft</span>
                      <input 
                        type="number" 
                        placeholder="10" 
                        className="w-16 px-3 py-2 border border-l-0 border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary"
                        data-testid="input-height-inches"
                      />
                      <span className="px-3 py-2 bg-slate-100 border border-l-0 border-slate-300 rounded-r-md text-slate-600">in</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Weight
                    </label>
                    <div className="flex">
                      <input 
                        type="number" 
                        placeholder="180" 
                        className="w-full px-3 py-2 border border-slate-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                        data-testid="input-weight"
                      />
                      <span className="px-3 py-2 bg-slate-100 border border-l-0 border-slate-300 rounded-r-md text-slate-600">lbs</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-slate-500 text-center mb-4">
                  Standard caskets accommodate up to 6'4" and 300 lbs. For larger sizes, please call us for custom options.
                </p>
                
                <Link href="/customization" onClick={() => window.scrollTo(0, 0)}>
                  <Button className="w-full" data-testid="button-contact-sizing">
                    <Heart className="h-4 w-4 mr-2" />
                    Contact Us About Custom Sizing
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
