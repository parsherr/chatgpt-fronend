"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { usePathname } from "next/navigation"
import { useState } from "react"
import "./globals.css"

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname()
  
  // Theme initial state'ini cookie'den oku
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    if (typeof window === "undefined") return "system"
    
    const cookies = document.cookie.split(";")
    const themeCookie = cookies.find(cookie => cookie.trim().startsWith("theme="))
    
    if (themeCookie) {
      const themeValue = themeCookie.split("=")[1] as "light" | "dark" | "system"
      return ["light", "dark", "system"].includes(themeValue) ? themeValue : "system"
    }
    
    return "system"
  })
  
  // Sidebar initial state'ini cookie'den oku
  const [sidebarOpen] = useState(() => {
    if (typeof window === "undefined") return true
    
    const cookies = document.cookie.split(";")
    const sidebarCookie = cookies.find(cookie => cookie.trim().startsWith("sidebar_state="))
    
    if (sidebarCookie) {
      const value = sidebarCookie.split("=")[1]
      return value === "true"
    }
    
    return true
  })

  // Theme değiştirme fonksiyonu - cookie'ye de kaydet
  const handleSetTheme = (newTheme: "light" | "dark" | "system") => {
    setTheme(newTheme)
    
    // Cookie'ye kaydet
    if (typeof window !== "undefined") {
      document.cookie = `theme=${newTheme}; path=/; max-age=${60 * 60 * 24 * 365}`
    }
  }
  
  // Sidebar'ın gösterilip gösterilmeyeceğini belirle
  const shouldShowSidebar = pathname === '/' || pathname.startsWith('/chat')

  return (
    <html lang="tr">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const cookies = document.cookie.split(";");
                
                // Theme
                const themeCookie = cookies.find(c => c.trim().startsWith("theme="));
                const theme = themeCookie ? themeCookie.split("=")[1] : "system";
                const validTheme = ["light", "dark", "system"].includes(theme) ? theme : "system";
                
                const root = document.documentElement;
                root.classList.remove("light", "dark");
                
                if (validTheme === "system") {
                  root.classList.add(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
                } else {
                  root.classList.add(validTheme);
                }
                
                // Sidebar (CSS custom property)
                const sidebarCookie = cookies.find(c => c.trim().startsWith("sidebar_state="));
                const sidebarOpen = sidebarCookie ? sidebarCookie.split("=")[1] === "true" : true;
                root.style.setProperty('--initial-sidebar-state', sidebarOpen ? 'expanded' : 'collapsed');
              })();
            `,
          }}
        />
      </head>
      <body>
        {shouldShowSidebar ? (
          <SidebarProvider defaultOpen={sidebarOpen}>
            <AppSidebar theme={theme} setTheme={handleSetTheme} />
            <main className="flex-1 flex flex-col min-h-screen">
              <div className="flex-1">
                {children}
              </div>
            </main>
          </SidebarProvider>
        ) : (
          <div className="min-h-screen">
            {children}
          </div>
        )}
      </body>
    </html>
  )
}