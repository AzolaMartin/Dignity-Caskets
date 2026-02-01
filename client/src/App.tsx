import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Catalog from "@/pages/catalog";
import ProductDetails from "@/pages/product-details";
import Checkout from "@/pages/checkout";
import Cart from "@/pages/cart";
import Feedback from "@/pages/feedback";
import FtcRights from "@/pages/ftc-rights";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import OurStory from "@/pages/our-story";
import MissionVision from "@/pages/mission-vision";
import Customization from "@/pages/customization";
import ColorGuide from "@/pages/color-guide";
import NotFound from "@/pages/not-found";
import Chatbot from "@/components/chatbot";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/catalog" component={Catalog} />
      <Route path="/product/:id" component={ProductDetails} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/cart" component={Cart} />
      <Route path="/feedback" component={Feedback} />
      <Route path="/ftc-rights" component={FtcRights} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/our-story" component={OurStory} />
      <Route path="/mission-vision" component={MissionVision} />
      <Route path="/customization" component={Customization} />
      <Route path="/color-guide" component={ColorGuide} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <Chatbot />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
