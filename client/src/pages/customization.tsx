import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Ruler, Phone, Mail } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function Customization() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interiorLength: "",
    interiorWidth: "",
    interiorDepth: "",
    additionalNotes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("POST", "/api/custom-size-requests", formData);
      toast({
        title: "Custom Size Request Submitted",
        description: "We'll contact you within 24 hours to discuss your custom casket requirements.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        interiorLength: "",
        interiorWidth: "",
        interiorDepth: "",
        additionalNotes: "",
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Custom Size Caskets</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We understand that standard sizes don't fit everyone. Submit your custom measurements below, and our team will work with you to create the perfect fit.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5" />
                  Request Custom Dimensions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Contact Information</h3>
                    
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        data-testid="input-custom-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        data-testid="input-custom-email"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        data-testid="input-custom-phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Interior Dimensions (inches)</h3>
                    <p className="text-sm text-slate-500">
                      Please provide the interior dimensions needed for your loved one.
                    </p>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="length">Length</Label>
                        <Input
                          id="length"
                          type="number"
                          placeholder="e.g., 84"
                          value={formData.interiorLength}
                          onChange={(e) => setFormData({ ...formData, interiorLength: e.target.value })}
                          required
                          data-testid="input-custom-length"
                        />
                      </div>

                      <div>
                        <Label htmlFor="width">Width</Label>
                        <Input
                          id="width"
                          type="number"
                          placeholder="e.g., 28"
                          value={formData.interiorWidth}
                          onChange={(e) => setFormData({ ...formData, interiorWidth: e.target.value })}
                          required
                          data-testid="input-custom-width"
                        />
                      </div>

                      <div>
                        <Label htmlFor="depth">Depth</Label>
                        <Input
                          id="depth"
                          type="number"
                          placeholder="e.g., 23"
                          value={formData.interiorDepth}
                          onChange={(e) => setFormData({ ...formData, interiorDepth: e.target.value })}
                          required
                          data-testid="input-custom-depth"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special requirements, preferred materials, colors, or other details..."
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                      rows={4}
                      data-testid="input-custom-notes"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isSubmitting}
                    data-testid="button-submit-custom"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Custom Size Request"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Standard Casket Dimensions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-600">
                    For reference, here are the typical interior dimensions of our standard caskets:
                  </p>
                  <div className="bg-slate-100 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Interior Length:</span>
                      <span className="font-semibold">79 inches</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Interior Width:</span>
                      <span className="font-semibold">24 inches</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Interior Depth:</span>
                      <span className="font-semibold">15 inches</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">
                    If these dimensions don't meet your needs, we offer oversized and custom-built options.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-600">
                    Our team is here to guide you through the custom sizing process. We understand this is a difficult time and want to make things as easy as possible.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Phone className="h-5 w-5" />
                      <a href="tel:+13232503909" className="hover:underline">(323) 250-3909</a>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Mail className="h-5 w-5" />
                      <a href="mailto:dignitycaskets1@gmail.com" className="hover:underline">dignitycaskets1@gmail.com</a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Custom Sizing Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-slate-600 list-decimal list-inside">
                    <li>Submit your custom dimensions using the form</li>
                    <li>Our team will review your request within 24 hours</li>
                    <li>We'll provide a quote and available options</li>
                    <li>Once confirmed, your custom casket will be crafted</li>
                    <li>Delivery directly to your chosen funeral home</li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
