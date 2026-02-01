import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ArrowLeft } from "lucide-react";

const colorGuide = [
  {
    name: "Silver/Gray",
    description: "Represents dignity, elegance, and sophistication. A timeless choice that conveys respect and honor. Silver caskets are often chosen for their classic beauty and ability to complement any memorial service setting.",
    color: "bg-gray-400",
  },
  {
    name: "White",
    description: "Symbolizes purity, peace, and innocence. Often chosen for those who lived a life of faith and virtue. White caskets evoke a sense of serenity and are frequently selected for services celebrating a life of grace.",
    color: "bg-white border-2 border-slate-300",
  },
  {
    name: "Black",
    description: "Represents formality, strength, and respect. A classic choice that conveys solemnity and reverence. Black caskets offer a distinguished appearance and are traditionally associated with honor and dignity.",
    color: "bg-slate-800",
  },
  {
    name: "Bronze/Copper",
    description: "Symbolizes timelessness and warmth. These earth tones represent stability and enduring love. Bronze and copper finishes add a sense of permanence and are often chosen to reflect a strong, grounded personality.",
    color: "bg-amber-700",
  },
  {
    name: "Blue Tones",
    description: "Represents serenity and tranquility. Often chosen to honor veterans or those who served their community. Blue caskets evoke feelings of calm and are associated with loyalty, trust, and devotion.",
    color: "bg-blue-900",
  },
  {
    name: "Rose/Pink",
    description: "Symbolizes love, compassion, and grace. Often selected to celebrate a life filled with warmth and kindness. Rose-tinted caskets offer a gentle, nurturing aesthetic that honors a loving spirit.",
    color: "bg-rose-300",
  },
];

export default function ColorGuide() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/" onClick={() => window.scrollTo(0, 0)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Color Guide & Symbolism</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Understanding the meaning behind casket colors can help you make a meaningful choice that honors your loved one's memory
          </p>
        </div>

        <div className="mb-12">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-3">The Importance of Color Choice</h2>
              <p className="text-slate-600">
                Color plays a significant role in memorial services, helping to convey emotions, honor traditions, and celebrate the unique personality of your loved one. Each color carries its own symbolism and meaning, allowing you to create a tribute that feels personal and meaningful.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {colorGuide.map((color, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className={`w-16 h-16 ${color.color} rounded-full mb-4 shadow-sm`}></div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{color.name}</h3>
                <p className="text-slate-600">{color.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Card>
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Need Help Choosing?</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Our compassionate team is here to help you select the perfect casket color that honors your loved one's memory. Contact us for personalized guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link href="/catalog" onClick={() => window.scrollTo(0, 0)}>
                    Browse Catalog
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href="tel:+13232503909">Call (323) 250-3909</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
