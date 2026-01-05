import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  console.error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

interface CheckoutFormProps {
  productName: string;
  amount: number;
}

const CheckoutForm = ({ productName, amount }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/checkout?success=true",
      },
      redirect: "if_required",
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setPaymentSuccess(true);
      toast({
        title: "Payment Successful",
        description: "Thank you for your purchase! We will contact you shortly.",
      });
    }
  };

  if (paymentSuccess) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Payment Successful!</h2>
        <p className="text-slate-600 mb-2">Thank you for your purchase of</p>
        <p className="text-xl font-semibold text-slate-800 mb-6">{productName}</p>
        <p className="text-slate-600 mb-8">We will contact you within 24 hours to arrange delivery details.</p>
        <Link href="/">
          <Button data-testid="button-return-home">Return to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-50 p-4 rounded-lg mb-6">
        <p className="text-sm text-slate-600">You are purchasing:</p>
        <p className="text-lg font-semibold text-slate-800">{productName}</p>
        <p className="text-2xl font-bold text-amber-700">${amount.toLocaleString()}</p>
      </div>
      
      <PaymentElement />
      
      <Button 
        type="submit" 
        className="w-full bg-amber-700 hover:bg-amber-800 text-white py-6 text-lg"
        disabled={!stripe || isProcessing}
        data-testid="button-pay"
      >
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Processing...
          </>
        ) : (
          `Pay $${amount.toLocaleString()}`
        )}
      </Button>
      
      <p className="text-xs text-slate-500 text-center">
        Your payment is secured by Stripe. We never store your card details.
      </p>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [productName, setProductName] = useState("");
  const [amount, setAmount] = useState(0);

  const searchParams = new URLSearchParams(window.location.search);
  const productId = searchParams.get("productId");

  useEffect(() => {
    if (!stripePromise) {
      setError("Payment system is not configured. Please contact support.");
      setIsLoading(false);
      return;
    }

    if (!productId) {
      setError("No product selected. Please select a product first.");
      setIsLoading(false);
      return;
    }

    // Only send productId - server fetches authoritative pricing
    apiRequest("POST", "/api/create-payment-intent", { 
      productId: parseInt(productId)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
          setProductName(data.productName);
          setAmount(data.amount);
        } else {
          setError(data.message || "Failed to initialize payment");
        }
        setIsLoading(false);
      })
      .catch((err) => {
        setError("Failed to connect to payment system");
        setIsLoading(false);
      });
  }, [productId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-amber-700 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Preparing checkout...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <Link href="/catalog">
              <Button variant="outline" data-testid="button-back-catalog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalog
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!clientSecret || !stripePromise) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-red-600 mb-4">Unable to initialize payment. Please try again.</p>
            <Link href="/catalog">
              <Button variant="outline" data-testid="button-back-catalog-2">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Catalog
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-lg mx-auto px-4">
        <Link href="/catalog">
          <Button variant="ghost" className="mb-6" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalog
          </Button>
        </Link>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Complete Your Purchase</CardTitle>
            <CardDescription>
              Enter your payment details to complete your order
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm productName={productName} amount={amount} />
            </Elements>
          </CardContent>
        </Card>
        
        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Need help? Call us at (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
}
