import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Star, ArrowLeft } from "lucide-react";

const allTestimonials = [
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
    text: "I was skeptical about ordering a casket online, but Dignity Caskets exceeded all my expectations. The casket was stunning and arrived in perfect condition. They truly care about families.",
    author: "James T., Chicago IL",
    rating: 5,
  },
  {
    text: "The funeral home tried to pressure us into an expensive casket, but thanks to Dignity Caskets we found a beautiful option at a fraction of the price. Forever grateful.",
    author: "Linda W., Seattle WA",
    rating: 5,
  },
  {
    text: "From start to finish, the experience was seamless. The team was patient with all our questions and the delivery was on time. My father would have been proud of the casket we chose.",
    author: "Michael R., Miami FL",
    rating: 5,
  },
  {
    text: "Outstanding quality and incredible savings. The copper casket we ordered was absolutely gorgeous. The whole process was handled with dignity and professionalism.",
    author: "Patricia H., Dallas TX",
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

export default function Feedback() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4" data-testid="button-back-home">
            <Link href="/" onClick={() => window.scrollTo(0, 0)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Customer Feedback</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Read what families across the country have to say about their experience with Dignity Caskets
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allTestimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-6">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 mb-4 text-lg">"{testimonial.text}"</p>
                <div className="font-medium text-slate-800">- {testimonial.author}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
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
