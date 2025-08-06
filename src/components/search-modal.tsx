"use client"

import * as React from "react"
import { Search, MessageCircle, X, Edit } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mock chat data grouped by date
const chatsByDate = {
  Today: [
    { id: 1, title: "Yanlışlıkla yazma yardım", url: "/chat/1" },
    { id: 2, title: "Pricing Component İsimleri", url: "/chat/2" },
  ],
  Yesterday: [
    { id: 3, title: "Chatbot Site Sayfaları", url: "/chat/3" },
    { id: 4, title: "Next.js SSR nedir", url: "/chat/4" },
    { id: 5, title: "Roblox Premium İptali", url: "/chat/5" },
  ],
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = React.useState("")
  
  // Filter chats based on search query
  const filteredChats = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return chatsByDate
    }
    
    const filtered: Record<string, Array<{id: number, title: string, url: string}>> = {}
    Object.entries(chatsByDate).forEach(([date, chats]) => {
      const matchingChats = chats.filter(chat =>
        chat.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
      if (matchingChats.length > 0) {
        filtered[date] = matchingChats
      }
    })
    
    return filtered
  }, [searchQuery])

  const handleChatClick = (chatUrl: string) => {
    window.location.href = chatUrl
    onOpenChange(false)
  }

  const handleNewChat = () => {
    window.location.href = "/chat"
    onOpenChange(false)
  }

  // Reset search when modal closes
  React.useEffect(() => {
    if (!open) {
      setSearchQuery("")
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 gap-0 max-h-[70vh] overflow-hidden [&>button]:hidden">
        {/* Header */}
        <div className="flex items-center gap-2 p-3 border-b">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 border-0 focus-visible:ring-0 text-sm"
            autoFocus
          />
          <button
            onClick={() => onOpenChange(false)}
            className="p-1 hover:bg-muted rounded-sm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto max-h-[calc(70vh-60px)] scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
          {/* New Chat Option */}
          <div className="p-2">
            <button
              onClick={handleNewChat}
              className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center">
                <Edit className="h-3.5 w-3.5 text-primary" />
              </div>
              <div>
                <div className="font-medium text-sm">New chat</div>
                <div className="text-xs text-muted-foreground">Start a new conversation</div>
              </div>
            </button>
          </div>

          {/* Chat Results */}
          {Object.keys(filteredChats).length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">
              <Search className="h-6 w-6 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No chats found</p>
              <p className="text-xs">Try a different search term</p>
            </div>
          ) : (
            Object.entries(filteredChats).map(([date, chats]) => (
              <div key={date} className="px-2 pb-2">
                <h3 className="text-xs font-medium text-muted-foreground px-2 py-1.5">
                  {date}
                </h3>
                <div className="space-y-0.5">
                  {chats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => handleChatClick(chat.url)}
                      className="w-full flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 transition-colors text-left"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      <div className="flex-1 truncate">
                        <div className="font-medium text-sm truncate">{chat.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
} 