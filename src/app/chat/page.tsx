"use client"

import { Suspense } from "react";
import AI_Prompt from "@/components/ai-prompt";
import { Bot, Copy, ThumbsUp, ThumbsDown, CheckCircle2, AlertCircle } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface Message {
  id: number;
  type: "user" | "ai";
  content: string;
  time: string;
}

function ChatPageContent() {
  const { state } = useSidebar();
  const searchParams = useSearchParams();
  const sidebarWidth = state === "expanded" ? "16rem" : "3rem";
  const processedUrl = useRef(false);
  const [alert, setAlert] = useState<{
    type: 'success' | 'error';
    title: string;
    description?: string;
  } | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    // {
    //   id: 1,
    //   type: "user",
    //   content: "Merhaba! React ile bir web uygulaması geliştiriyorum, yardımcı olabilir misin?",
    //   time: "14:30"
    // },
    {
      id: 2,
      type: "ai",
      content: "Merhaba! Size nasıl yardımcı olabilirim? sorularınız var mı?",
      time: "14:31"
    },
    // {
    //   id: 3,
    //   type: "user",
    //   content: "State management konusunda kararsızım. Redux mi kullanmalıyım yoksa Context API yeterli mi?",
    //   time: "14:32"
    // },
    // {
    //   id: 4,
    //   type: "ai",
    //   content: "Bu karar uygulamanızın karmaşıklığına bağlı. Küçük-orta ölçekli uygulamalar için Context API genellikle yeterlidir. Ancak şu durumlardan biri varsa Redux düşünebilirsiniz:\n\n• Çok fazla global state\n• Karmaşık state güncellemeleri\n• Time-travel debugging ihtiyacı\n• Middleware kullanımı\n\nUygulamanızın boyutu ve karmaşıklığı hakkında daha fazla bilgi verebilir misiniz?",
    //   time: "14:33"
    // },
    // {
    //   id: 5,
    //   type: "user",
    //   content: "Orta ölçekli bir e-ticaret uygulaması. Kullanıcı bilgileri, sepet, ürün filtreleri gibi state'ler var.",
    //   time: "14:35"
    // },
    // {
    //   id: 6,
    //   type: "ai",
    //   content: "E-ticaret uygulaması için Redux veya Zustand'ı öneririm. Sepet işlemleri, kullanıcı oturumu ve ürün filtreleri gibi karmaşık state'ler olduğu için Context API sınırlarını zorlayabilir. Redux Toolkit kullanırsanız kurulum ve kullanım çok daha basit hale gelmiş durumda.\n\nÖrnek bir sepet state yapısı gösterebilirim isterse?",
    //   time: "14:36"
    // }
  ]);

  // URL'den gelen mesajı chat'e ekle (sadece bir kez)
  useEffect(() => {
    const messageFromUrl = searchParams.get('message');
    if (messageFromUrl && !processedUrl.current) {
      processedUrl.current = true;
      const decodedMessage = decodeURIComponent(messageFromUrl);
      
      const newMessage = {
        id: Date.now(),
        type: "user" as const,
        content: decodedMessage,
        time: ""
      };
      
      setMessages(prev => [...prev, newMessage]);
      
      // URL'i hemen temizle
      window.history.replaceState({}, '', '/chat');
    }
  }, [searchParams]);

  const handleSendMessage = (message: string) => {
    if (message.trim()) {
      const userMessage = {
        id: Date.now(),
        type: "user" as const,
        content: message.trim(),
        time: ""
      };
      
      setMessages(prev => [...prev, userMessage]);

      // AI response simülasyonu
      setTimeout(() => {
        const aiMessage = {
          id: Date.now() + 1,
          type: "ai" as const,
          content: "Şuanda LLM API'si bağlanmadı. Bu özellik geçici olarak hizmet dışıdır, lütfen daha sonra tekrar deneyin.",
          time: ""
        };
        
        setMessages(prev => [...prev, aiMessage]);
      }, 1000); // 1 saniye gecikme ile AI cevabı
    }
  };

  const showAlert = (type: 'success' | 'error', title: string, description?: string) => {
    setAlert({ type, title, description });
    setTimeout(() => setAlert(null), 4000); // Hide after 4 seconds
  };

  const handleCopyMessage = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      showAlert('success', 'Success! Message copied to clipboard', 'The AI response has been copied to your clipboard.');
    } catch (err) {
      console.error('Failed to copy message:', err);
      showAlert('error', 'Unable to copy message.', 'Please check your browser permissions and try again.');
    }
  };

  const handleLikeMessage = (messageId: number) => {
    // TODO: Send feedback to training data
    console.log(`Liked message ${messageId}`);
    showAlert('error', 'Feature Currently Unavailable', 'The good response feedback feature is currently out of service. Please try again later.');
  };

  const handleDislikeMessage = (messageId: number) => {
    // TODO: Send feedback to training data
    console.log(`Disliked message ${messageId}`);
    showAlert('error', 'Feature Currently Unavailable', 'The bad response feedback feature is currently out of service. Please try again later.');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Alert */}
      {alert && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md mx-auto px-4">
          <Alert variant={alert.type === 'error' ? 'destructive' : 'default'}>
            {alert.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertTitle>{alert.title}</AlertTitle>
            {alert.description && (
              <AlertDescription>{alert.description}</AlertDescription>
            )}
          </Alert>
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 py-6 pb-48">
        <div className="max-w-4xl mx-auto space-y-6 w-full">
          {messages.map((message) => (
            <div key={message.id}>
              {message.type === "ai" ? (
                // AI Message Layout
                <div className="flex gap-3 justify-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#232323] rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="flex flex-col">
                    <div className="max-w-[70%] min-w-0 rounded-2xl px-4 py-3 bg-muted">
                      <p className="text-sm whitespace-pre-wrap break-words overflow-wrap-anywhere">{message.content}</p>
                    </div>
                    
                    {/* Action Buttons for AI messages */}
                    <div className="flex items-center gap-2 mt-2 ml-1">
                      <button
                        onClick={() => handleCopyMessage(message.content)}
                        className="p-1 rounded hover:bg-muted/50 transition-colors"
                        title="Copy message"
                      >
                        <Copy className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                      </button>
                      <button
                        onClick={() => handleLikeMessage(message.id)}
                        className="p-1 rounded hover:bg-muted/50 transition-colors"
                        title="Good response"
                      >
                        <ThumbsUp className="w-4 h-4 text-muted-foreground hover:text-green-600" />
                      </button>
                      <button
                        onClick={() => handleDislikeMessage(message.id)}
                        className="p-1 rounded hover:bg-muted/50 transition-colors"
                        title="Bad response"
                      >
                        <ThumbsDown className="w-4 h-4 text-muted-foreground hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // User Message Layout - Optimized
                <div className="flex justify-end">
                  <div className="max-w-[85%] min-w-0 rounded-2xl px-4 py-3 bg-[#e4e3e3d2] dark:bg-[#232323] text-black dark:text-white">
                    <p className="text-sm whitespace-pre-wrap break-words overflow-wrap-anywhere">{message.content}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* AI Prompt - Fixed bottom with sidebar awareness */}
      <div 
        className="fixed bottom-0 right-0 transition-all duration-300"
        style={{ 
          left: sidebarWidth,
        }}
      >
        <div className="flex justify-center px-4 md:px-6 lg:px-8 py-4">
          <AI_Prompt onSendMessage={handleSendMessage} />
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChatPageContent />
    </Suspense>
  );
}
