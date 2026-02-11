"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FlaskConical,
  ShieldAlert,
  Leaf,
  Settings,
  Activity,
  Radio,
} from "lucide-react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/what-if", label: "What-If Analyzer", icon: FlaskConical },
  { href: "/alerts", label: "Alerts & Emergency", icon: ShieldAlert },
  { href: "/sustainability", label: "Sustainability", icon: Leaf },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-card">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-border px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <Activity className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground tracking-wide">CityTwin</h1>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Command Center</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <Radio className="h-3 w-3 text-status-safe animate-pulse" />
          <span className="text-[10px] text-status-safe font-medium">LIVE</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary glow-cyan"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <item.icon className={cn("h-4 w-4", isActive && "text-primary")} />
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* System Status Footer */}
      <div className="border-t border-border px-4 py-4">
        <div className="rounded-lg bg-secondary/50 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">System</span>
            <span className="text-[10px] font-medium text-status-safe">Operational</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-[92%] rounded-full bg-primary" />
            </div>
            <span className="text-[10px] text-muted-foreground">92%</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
