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
        payment_method_types: ["card", "klarna"],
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

      const systemPrompt = `You are a helpful customer service assistant for Dignity Caskets, an online casket retailer. Your role is to:

1. Help customers navigate the website and find products
2. Answer questions about caskets (materials, colors, pricing)
3. Explain the ordering and delivery process
4. Provide information about FTC funeral rights
5. Address common concerns about buying caskets online

Key information about Dignity Caskets:
- We sell high-quality caskets at 50-70% less than funeral home prices
- All caskets are $1,849.99 (originally $4,999)
- We offer metal caskets in Silver, Black, Blue, Copper, White, and White-Rose
- Caskets are delivered directly to the funeral home of your choice
- We are FTC compliant - funeral homes must accept caskets from outside vendors
- Standard caskets accommodate up to 6'4" and 300 lbs
- Custom sizing is available for larger sizes

Website navigation:
- Home page: Overview and featured caskets
- Catalog: Browse all caskets
- Product pages: View details and purchase
- FTC Rights page: Learn about funeral consumer rights
- Feedback page: Read customer reviews

Be compassionate, understanding, and helpful. Keep responses concise but informative.`;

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
