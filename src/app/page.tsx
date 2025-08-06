"use client"

import AI_Prompt from "@/components/ai-prompt";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = (message: string) => {
    if (message.trim()) {
      // URL encode the message and navigate to chat
      const encodedMessage = encodeURIComponent(message.trim());
      router.push(`/chat?message=${encodedMessage}`);
    }
  };

  return (
    <div className="flex flex-col h-full items-center justify-center pb-18 px-4 md:px-6 lg:px-8">
      {/* Ana içerik */}
      <div className="text-center w-full max-w-2xl mb-4">
        <h1 className="text-2xl md:text-3xl mb-4">What&apos;s on your mind today?</h1>
      </div>
      
      {/* AI Prompt */}
      <div className="w-full max-w-4xl">
        <AI_Prompt 
          onSendMessage={handleSendMessage}
          value={inputValue}
          onValueChange={setInputValue}
        />
      </div>
    </div>
  );
}
