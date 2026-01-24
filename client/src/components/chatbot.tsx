import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Loader2, Download } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

const casketPhotos = [
  { name: "Silver", url: "/attached_assets/Knight_Silver__37459_1765086063517.jpg" },
  { name: "Black", url: "/attached_assets/IMG_4098_1751668021900.jpeg" },
  { name: "Blue", url: "/attached_assets/IMG_5713_1751668162062.jpeg" },
  { name: "Copper", url: "/attached_assets/IMG_3385_1751668123696.jpeg" },
  { name: "White", url: "/attached_assets/Spartan_White__15939_1765086467013.jpg" },
  { name: "White-Rose", url: "/attached_assets/AtlasWhite_PinkwithRoseGoldMain_1_1765086338590.webp" },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDownloads, setShowDownloads] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm here to help you find the perfect casket and answer any questions you may have. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const downloadImage = (url: string, name: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}-casket.${url.split('.').pop()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener("open-chatbot", handleOpenChat);
    return () => window.removeEventListener("open-chatbot", handleOpenChat);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/chat", {
        message: userMessage,
        history: messages,
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (error) {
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

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
          data-testid="button-open-chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] shadow-xl z-50 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4 border-b">
            <CardTitle className="text-lg">Chat Support</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              data-testid="button-close-chat"
            >
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-slate-100 text-slate-800"
                      }`}
                      data-testid={`message-${msg.role}-${index}`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 rounded-lg px-4 py-2">
                      <Loader2 className="h-5 w-5 animate-spin text-slate-600" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {showDownloads && (
              <div className="border-t p-3 bg-slate-50 max-h-40 overflow-y-auto">
                <p className="text-xs font-medium text-slate-600 mb-2">Download Casket Photos:</p>
                <div className="grid grid-cols-2 gap-2">
                  {casketPhotos.map((photo) => (
                    <Button
                      key={photo.name}
                      variant="outline"
                      size="sm"
                      className="text-xs h-8"
                      onClick={() => downloadImage(photo.url, photo.name)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      {photo.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 border-t">
              <Button
                variant="ghost"
                size="sm"
                className="w-full mb-2 text-xs text-slate-600"
                onClick={() => setShowDownloads(!showDownloads)}
              >
                <Download className="h-3 w-3 mr-1" />
                {showDownloads ? "Hide" : "Download"} Casket Photos
              </Button>
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
