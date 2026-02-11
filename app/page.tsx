"use client"

import { KPICards } from "@/components/kpi-cards"
import { CityMap } from "@/components/city-map"
import { AIInsights } from "@/components/ai-insights"
import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { Clock, MapPin } from "lucide-react"

export default function DashboardPage() {
  const { scenario, cityStatus } = useScenario()

  const timeLabels = {
    morning: "06:00 - 12:00",
    afternoon: "12:00 - 17:00",
    evening: "17:00 - 22:00",
    night: "22:00 - 06:00",
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Command Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Smart City Digital Twin - Live Monitoring</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground capitalize">{scenario.timeOfDay}</span>
            <span className="text-[10px] font-mono text-muted-foreground">{timeLabels[scenario.timeOfDay]}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Metro City</span>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2",
              cityStatus === "normal" && "bg-status-safe/5 border-status-safe/20 text-status-safe",
              cityStatus === "warning" && "bg-status-risk/5 border-status-risk/20 text-status-risk",
              cityStatus === "emergency" && "bg-status-critical/5 border-status-critical/20 text-status-critical"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                cityStatus === "normal" && "bg-status-safe animate-pulse",
                cityStatus === "warning" && "bg-status-risk animate-pulse",
                cityStatus === "emergency" && "bg-status-critical animate-pulse"
              )}
            />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {cityStatus}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <KPICards />

      {/* Map + AI Insights */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CityMap showCritical={false} />
        </div>
        <div className="xl:col-span-1">
          <AIInsights />
        </div>
      </div>
    </div>
  )
}
