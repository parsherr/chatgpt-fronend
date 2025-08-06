"use client"

import * as React from "react"
import { Monitor, Moon, Sun, Bell, Clock, Link, Database, Shield, User, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

interface SettingsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: "light" | "dark" | "system"
  setTheme: (theme: "light" | "dark" | "system") => void
}

type SettingsCategory = "general" | "notifications" | "personalization" | "connected-apps" | "data-controls" | "security" | "account"

const settingsCategories = [
  { id: "general", label: "General", icon: Monitor },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "personalization", label: "Personalization", icon: Clock },
  { id: "connected-apps", label: "Connected apps", icon: Link },
  { id: "data-controls", label: "Data controls", icon: Database },
  { id: "security", label: "Security", icon: Shield },
  { id: "account", label: "Account", icon: User },
] as const

export function SettingsModal({ open, onOpenChange, theme, setTheme }: SettingsModalProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<SettingsCategory>("general")
  
  // Tema değiştiğinde hemen DOM'u güncelle (kullanıcı deneyimi için)
  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme])

  const getCurrentCategoryLabel = () => {
    return settingsCategories.find(cat => cat.id === selectedCategory)?.label || "Settings"
  }

  const renderCategoryContent = () => {
    switch (selectedCategory) {
      case "general":
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Theme</Label>
                <RadioGroup
                  value={theme}
                  onValueChange={(value) => setTheme(value as "light" | "dark" | "system")}
                  className="grid grid-cols-1 gap-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light" className="flex items-center gap-2 cursor-pointer text-sm">
                      <Sun className="h-4 w-4" />
                      Light Theme
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dark" id="dark" />
                    <Label htmlFor="dark" className="flex items-center gap-2 cursor-pointer text-sm">
                      <Moon className="h-4 w-4" />
                      Dark Theme
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="system" id="system" />
                    <Label htmlFor="system" className="flex items-center gap-2 cursor-pointer text-sm">
                      <Monitor className="h-4 w-4" />
                      System Default
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        )
      
      case "personalization":
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Theme</Label>
                <select className="w-full p-2 text-sm border rounded-md bg-background">
                  <option value="system">System</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-sm font-medium">Language</Label>
                <select className="w-full p-2 text-sm border rounded-md bg-background">
                  <option value="auto">Auto-detect</option>
                  <option value="tr">Turkish</option>
                  <option value="en">English</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-sm font-medium">Spoken language</Label>
                <select className="w-full p-2 text-sm border rounded-md bg-background">
                  <option value="auto">Auto-detect</option>
                  <option value="tr">Turkish</option>
                  <option value="en">English</option>
                </select>
                <p className="text-xs text-muted-foreground">
                  For best results, select the language you mainly speak. If it&apos;s not listed, it may still be supported via auto-detection.
                </p>
              </div>
              
              <div className="space-y-2">
                <Label className="text-sm font-medium">Voice</Label>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    <Sun className="h-4 w-4" />
                  </Button>
                  <select className="flex-1 p-2 text-sm border rounded-md bg-background">
                    <option value="sol">Sol</option>
                    <option value="luna">Luna</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">Show follow-up suggestions in chats</Label>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        )
      
      case "account":
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Email Address</Label>
                <div className="p-3 bg-muted/50 rounded-md border">
                  <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="p-3 rounded-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Delete Account</p>
                      <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
                    </div>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      disabled
                      className="opacity-50 cursor-not-allowed"
                    >
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      default:
        return (
          <div className="flex items-center justify-center h-32">
            <p className="text-sm text-muted-foreground">This section is coming soon</p>
          </div>
        )
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] h-[500px] p-0 [&>button]:hidden">
        <div className="flex h-full">
          {/* Sol Sidebar */}
          <div className="w-52 bg-muted/50 border-r">
            <div className="pt-3 pl-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenChange(false)}
                className="p-1 h-auto"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <nav className="p-1">
              {settingsCategories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id as SettingsCategory)}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary/20 text-primary" // daha koyu/yumuşak arka plan
                        : "hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {category.label}
                  </button>
                )
              })}
            </nav>
          </div>
          
          {/* Sağ İçerik */}
          <div className="flex-1 p-4 overflow-y-auto dark:bg-[#2f2f2f]">
            {/* Header sağ üstte */}
            <div className="flex items-center justify-between mb-4 border-b pb-2">
              <h2 className="text-lg font-medium">{getCurrentCategoryLabel()}</h2>
            </div>
            <div className="max-w-xl">
              {renderCategoryContent()}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
} 