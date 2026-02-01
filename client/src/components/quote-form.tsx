import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useCreateQuote } from "@/hooks/use-quotes";
import MeasurementForm from "@/components/measurement-form";
import { Layers, Shield, Palette } from "lucide-react";

const quoteFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  funeralHome: z.string().min(1, "Funeral home name is required"),
  casketType: z.string().min(1, "Please select a casket type"),
  selectedColor: z.string().optional(),
  customMeasurements: z.string().optional(),
  notes: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteFormSchema>;

export default function QuoteForm() {
  const { toast } = useToast();
  const createQuoteMutation = useCreateQuote();
  
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      funeralHome: "",
      casketType: "",
      selectedColor: "",
      customMeasurements: "",
      notes: "",
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    try {
      await createQuoteMutation.mutateAsync(data);
      toast({
        title: "Quote Request Submitted",
        description: "We'll contact you within 2 hours to discuss your needs.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit quote request. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        <h3 className="text-3xl font-bold text-slate-800 mb-6">Get Your Free Quote</h3>
        <p className="text-xl text-slate-600 mb-8">
          Let us help you during this difficult time. Get a personalized quote and learn about our next-day delivery options.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter first name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter last name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="Enter phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="funeralHome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Funeral Home Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter funeral home name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="casketType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Casket Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select casket type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="metal">Metal Caskets</SelectItem>
                      <SelectItem value="wood">Wood Caskets</SelectItem>
                      <SelectItem value="premium">Premium Collection</SelectItem>
                      <SelectItem value="guidance">Not sure - need guidance</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="selectedColor"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">
                    <Palette className="h-4 w-4 mr-2" />
                    Preferred Color (Optional)
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred color" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="silver">Silver/Gray</SelectItem>
                      <SelectItem value="white">White</SelectItem>
                      <SelectItem value="black">Black</SelectItem>
                      <SelectItem value="bronze">Bronze/Copper</SelectItem>
                      <SelectItem value="blue">Navy/Steel Blue</SelectItem>
                      <SelectItem value="mahogany">Mahogany</SelectItem>
                      <SelectItem value="cherry">Cherry Wood</SelectItem>
                      <SelectItem value="oak">Natural Oak</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={4} 
                      placeholder="Any special requirements or questions..." 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <MeasurementForm 
              onMeasurementsChange={(measurements) => 
                form.setValue("customMeasurements", measurements)
              }
              initialMeasurements={form.watch("customMeasurements")}
            />

            <Button 
              type="submit" 
              className="w-full" 
              disabled={createQuoteMutation.isPending}
            >
              <Layers className="h-4 w-4 mr-2" />
              {createQuoteMutation.isPending ? "Submitting..." : "Request Free Quote"}
            </Button>
          </form>
        </Form>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold text-slate-800 mb-1">Phone Support</h5>
                <p className="text-slate-600">Available 24/7 for urgent needs</p>
                <a href="tel:+13232503909" className="text-primary font-medium hover:underline">(323) 250-3909</a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold text-slate-800 mb-1">Email Support</h5>
                <p className="text-slate-600">Response within 2 hours</p>
                <a href="mailto:dignitycaskets1@gmail.com" className="text-primary font-medium hover:underline">dignitycaskets1@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h5 className="font-semibold text-slate-800 mb-1">Delivery Coverage</h5>
                <p className="text-slate-600">Continental United States</p>
                <p className="text-primary font-medium">Next-day delivery available</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <h5 className="font-semibold text-slate-800 mb-2 flex items-center">
                <Shield className="h-4 w-4 mr-2 text-primary" />
                Our Promise
              </h5>
              <p className="text-slate-600 text-sm">
                Transparent pricing, compassionate service, and guaranteed quality. Your satisfaction and peace of mind are our priority.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
