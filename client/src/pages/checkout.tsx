import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle, Loader2, Truck } from "lucide-react";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  console.error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  funeralHome: string;
}

interface CheckoutFormProps {
  productName: string;
  amount: number;
  productId: string;
}

const CheckoutForm = ({ productName, amount, productId }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    funeralHome: '',
  });

  const handleShippingChange = (field: keyof ShippingInfo, value: string) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
  };

  const isShippingComplete = () => {
    return shippingInfo.fullName && 
           shippingInfo.email && 
           shippingInfo.phone && 
           shippingInfo.funeralHome &&
           shippingInfo.address && 
           shippingInfo.city && 
           shippingInfo.state && 
           shippingInfo.zipCode;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (!isShippingComplete()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required shipping fields.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/checkout?success=true",
        payment_method_data: {
          billing_details: {
            name: shippingInfo.fullName,
            email: shippingInfo.email,
            phone: shippingInfo.phone,
            address: {
              line1: shippingInfo.address,
              city: shippingInfo.city,
              state: shippingInfo.state,
              postal_code: shippingInfo.zipCode,
              country: 'US',
            },
          },
        },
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
      const txKey = `ga_purchase_${paymentIntent.id}`;
      if (!sessionStorage.getItem(txKey) && typeof window.gtag === 'function') {
        window.gtag('event', 'purchase', {
          transaction_id: paymentIntent.id,
          value: amount,
          currency: 'USD',
          items: [{
            item_name: productName,
            item_id: productId || '',
            price: amount,
            quantity: 1,
          }],
        });
        sessionStorage.setItem(txKey, 'true');
      }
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
        <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Payment Successful!</h2>
        <p className="text-slate-600 mb-2">Thank you for your purchase of</p>
        <p className="text-xl font-semibold text-slate-800 mb-6">{productName}</p>
        <div className="bg-slate-50 p-4 rounded-lg mb-6 text-left max-w-sm mx-auto">
          <p className="text-sm font-semibold text-slate-700 mb-2">Shipping to:</p>
          <p className="text-slate-600">{shippingInfo.fullName}</p>
          <p className="text-slate-600">{shippingInfo.address}</p>
          <p className="text-slate-600">{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
          <p className="text-slate-600 mt-2">Funeral Home: {shippingInfo.funeralHome}</p>
        </div>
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
        <p className="text-2xl font-bold text-primary">${amount.toLocaleString()}</p>
      </div>

      <div className="border-t pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Truck className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-slate-800">Shipping Information</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="fullName">Name of Contact Person *</Label>
            <Input
              id="fullName"
              value={shippingInfo.fullName}
              onChange={(e) => handleShippingChange('fullName', e.target.value)}
              placeholder="John Smith"
              required
              data-testid="input-fullname"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={shippingInfo.email}
                onChange={(e) => handleShippingChange('email', e.target.value)}
                placeholder="john@example.com"
                required
                data-testid="input-email"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                value={shippingInfo.phone}
                onChange={(e) => handleShippingChange('phone', e.target.value)}
                placeholder="(555) 123-4567"
                required
                data-testid="input-phone"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="funeralHome">Funeral Home Name *</Label>
            <Input
              id="funeralHome"
              value={shippingInfo.funeralHome}
              onChange={(e) => handleShippingChange('funeralHome', e.target.value)}
              placeholder="Name of funeral home for delivery"
              required
              data-testid="input-funeralhome"
            />
            <p className="text-xs text-slate-500 mt-1 font-semibold">If delivering to a funeral home, please provide their name</p>
          </div>

          <div>
            <Label htmlFor="address">Street Address *</Label>
            <Input
              id="address"
              value={shippingInfo.address}
              onChange={(e) => handleShippingChange('address', e.target.value)}
              placeholder="123 Main Street"
              required
              data-testid="input-address"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={shippingInfo.city}
                onChange={(e) => handleShippingChange('city', e.target.value)}
                placeholder="New York"
                required
                data-testid="input-city"
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                value={shippingInfo.state}
                onChange={(e) => handleShippingChange('state', e.target.value)}
                placeholder="NY"
                required
                data-testid="input-state"
              />
            </div>
            <div>
              <Label htmlFor="zipCode">ZIP Code *</Label>
              <Input
                id="zipCode"
                value={shippingInfo.zipCode}
                onChange={(e) => handleShippingChange('zipCode', e.target.value)}
                placeholder="10001"
                required
                data-testid="input-zipcode"
              />
            </div>
          </div>

          </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Payment Details</h3>
        <PaymentElement />
      </div>
      
      <Button 
        type="submit" 
        className="w-full py-6 text-lg"
        disabled={!stripe || isProcessing || !isShippingComplete()}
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
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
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
              Enter your shipping and payment details to complete your order
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm productName={productName} amount={amount} productId={productId || ''} />
            </Elements>
          </CardContent>
        </Card>
        
        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Need help? Email us at <a href="mailto:dignitycaskets1@gmail.com" className="hover:underline">dignitycaskets1@gmail.com</a></p>
        </div>
      </div>
    </div>
  );
}
