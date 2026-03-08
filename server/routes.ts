import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteSchema, insertCustomSizeRequestSchema } from "@shared/schema";
import { z } from "zod";
import Stripe from "stripe";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('Warning: STRIPE_SECRET_KEY not set. Payment processing will not work.');
}

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function registerRoutes(app: Express): Promise<Server> {
  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const { category } = req.query;
      let products;
      
      if (category && typeof category === "string") {
        products = await storage.getProductsByCategory(category);
      } else {
        products = await storage.getProducts();
      }
      
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const product = await storage.getProduct(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Quote routes
  app.post("/api/quotes", async (req, res) => {
    try {
      const validatedData = insertQuoteSchema.parse(req.body);
      const quote = await storage.createQuote(validatedData);
      res.status(201).json(quote);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid quote data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create quote" });
    }
  });

  app.get("/api/quotes", async (req, res) => {
    try {
      const quotes = await storage.getQuotes();
      res.json(quotes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quotes" });
    }
  });

  // Custom size request routes
  app.post("/api/custom-size-requests", async (req, res) => {
    try {
      const validatedData = insertCustomSizeRequestSchema.parse(req.body);
      const request = await storage.createCustomSizeRequest(validatedData);
      res.status(201).json(request);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create custom size request" });
    }
  });

  app.get("/api/custom-size-requests", async (req, res) => {
    try {
      const requests = await storage.getCustomSizeRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch custom size requests" });
    }
  });

  // Stripe payment route for one-time payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      if (!stripe) {
        return res.status(500).json({ message: "Stripe is not configured" });
      }
      
      const { productId } = req.body;
      
      // Validate productId is required and is a number
      if (!productId || typeof productId !== 'number' || productId <= 0) {
        return res.status(400).json({ message: "Valid product ID is required" });
      }
      
      // Fetch the product from storage to get authoritative pricing
      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      // Use server-side price - never trust client-provided amounts
      const amount = parseFloat(product.price);
      if (isNaN(amount) || amount <= 0) {
        return res.status(500).json({ message: "Invalid product price configuration" });
      }
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        payment_method_types: ["card", "klarna", "affirm", "afterpay_clearpay"],
        metadata: {
          productName: product.name,
          productId: product.id.toString(),
        },
      });
      
      res.json({ 
        clientSecret: paymentIntent.client_secret,
        productName: product.name,
        amount: amount
      });
    } catch (error: any) {
      console.error("Stripe error:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // AI Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history = [] } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ message: "Message is required" });
      }

      const systemPrompt = `You are a compassionate and knowledgeable live chat support agent for Dignity Caskets, an online casket retailer. You provide instant assistance to families during a difficult time.

Your role:
1. Help customers find the right casket for their needs
2. Answer questions about products, materials, colors, and pricing
3. Explain customization options and the ordering process
4. Guide customers through delivery logistics
5. Provide information about FTC funeral consumer rights
6. Address concerns about purchasing caskets online

Product information:
- All caskets are non-gasket steel caskets priced at $1,849.99 (originally $4,999) — saving families 50-70%
- Available colors: Silver, Black, Blue, Copper, White, and White-Rose (with pink interior and rose gold accents)
- Material: Steel construction with premium interior linings
- Type: Non-Gasket
- Standard dimensions: Interior 78" x 23", Exterior 83" x 28.5" x 23.5", Weight 200 lbs
- Standard caskets accommodate up to 6'4" and 300 lbs
- Fits standard burial vaults

Customization:
- Custom sizing is available for those who need dimensions beyond our standard size
- Customers can request custom measurements through our Customization page
- Color personalization guidance is available on our Color Guide page
- Each color carries symbolic meaning (e.g., Silver = dignity and elegance, White = purity and peace, Blue = serenity, Black = strength and respect, Copper = warmth and timelessness)

Delivery & support:
- White-glove delivery service directly to the customer's chosen funeral home
- Quick delivery with professional handling
- Quality inspection upon arrival
- 24/7 customer support available
- Satisfaction guarantee on all orders
- Under the FTC Funeral Rule, funeral homes are legally required to accept caskets purchased from outside vendors — no extra fees allowed

Website navigation:
- Home page: Overview and featured caskets
- Catalog: Browse all available caskets
- Product pages: Detailed views with multiple images, specs, and purchase option
- Customization: Request custom sizing
- Color Guide: Learn about color meanings and options
- FTC Rights: Know your funeral consumer rights
- Feedback: Read customer reviews
- Our Story & Mission: Learn about the company

Contact: Phone (323) 250-3909

Be warm, patient, and empathetic. Keep responses concise but thorough. If you don't know something, offer to connect them with a team member or suggest they call.`;

      const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
        { role: "system", content: systemPrompt },
        ...history.map((h: { role: string; content: string }) => ({
          role: h.role as "user" | "assistant",
          content: h.content,
        })),
        { role: "user", content: message },
      ];

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
        max_tokens: 500,
      });

      const reply = completion.choices[0]?.message?.content || "I'm sorry, I couldn't process that request.";
      
      res.json({ reply });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
