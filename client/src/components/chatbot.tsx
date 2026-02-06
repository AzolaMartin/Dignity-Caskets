import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Loader2, Phone, Package, Palette, Truck, Scale } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickActions = [
  { label: "Browse Products", icon: Package, message: "What caskets do you have available and what are the prices?" },
  { label: "Customization", icon: Palette, message: "What customization options are available for the caskets?" },
  { label: "Delivery Info", icon: Truck, message: "How does the delivery process work? How long does shipping take?" },
  { label: "FTC Rights", icon: Scale, message: "What are my funeral consumer rights under the FTC Funeral Rule?" },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to Dignity Caskets! I'm here to help with any questions about our products, customization options, or delivery. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
      setHasUnread(false);
    };
    window.addEventListener("open-chatbot", handleOpenChat);
    return () => window.removeEventListener("open-chatbot", handleOpenChat);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
    if (isOpen) {
      setHasUnread(false);
    }
  }, [isOpen]);

  const sendMessage = async (messageText?: string) => {
    const userMessage = (messageText || input).trim();
    if (!userMessage || isLoading) return;

    setInput("");
    setShowQuickActions(false);
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/chat", {
        message: userMessage,
        history: messages,
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      if (!isOpen) setHasUnread(true);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I'm sorry, I'm having trouble responding right now. Please try again or call us at (323) 250-3909." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleQuickAction = (message: string) => {
    sendMessage(message);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 group"
          data-testid="button-open-chat"
        >
          <div className="relative">
            <div className="h-14 w-14 rounded-full bg-primary shadow-lg flex items-center justify-center transition-transform group-hover:scale-110">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
            {hasUnread && (
              <span className="absolute -top-1 -left-1 h-5 w-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">1</span>
              </span>
            )}
          </div>
          <span className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Live Chat Support
          </span>
        </button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-[340px] sm:w-[400px] h-[540px] shadow-2xl z-50 flex flex-col overflow-hidden border-0 rounded-2xl">
          <div className="bg-primary px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-400 rounded-full border-2 border-primary" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Dignity Caskets Support</h3>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 bg-green-400 rounded-full" />
                  Online — typically replies instantly
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 h-8 w-8"
              data-testid="button-close-chat"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <CardContent className="flex-1 flex flex-col p-0 overflow-hidden bg-slate-50">
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-3">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "assistant" && (
                      <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center mr-2 mt-1 shrink-0">
                        <MessageCircle className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                        msg.role === "user"
                          ? "bg-primary text-white rounded-br-md"
                          : "bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-md"
                      }`}
                      data-testid={`message-${msg.role}-${index}`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center mr-2 mt-1 shrink-0">
                      <MessageCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-slate-100">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]" />
                        <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]" />
                        <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]" />
                      </div>
                    </div>
                  </div>
                )}

                {showQuickActions && messages.length === 1 && (
                  <div className="pt-2">
                    <p className="text-xs text-slate-500 mb-2 font-medium">Quick topics:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {quickActions.map((action) => (
                        <button
                          key={action.label}
                          onClick={() => handleQuickAction(action.message)}
                          className="flex items-center gap-2 text-left px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 hover:border-primary hover:text-primary transition-colors shadow-sm"
                        >
                          <action.icon className="h-3.5 w-3.5 shrink-0" />
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="p-3 border-t bg-white">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  className="rounded-full border-slate-200 text-sm"
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className="rounded-full h-10 w-10 shrink-0"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Phone className="h-3 w-3 text-slate-400" />
                <span className="text-[11px] text-slate-400">
                  Or call us: (323) 250-3909
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
