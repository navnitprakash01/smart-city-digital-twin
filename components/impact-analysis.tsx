"use client"

import { useScenario } from "@/lib/scenario-context"
import { BASE_METRICS } from "@/lib/simulation-data"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

function getChangeStatus(current: number, base: number) {
  const pct = ((current - base) / base) * 100
  if (pct > 10) return "increase"
  if (pct < -10) return "decrease"
  return "stable"
}

function getChangeColor(status: string, invert = false) {
  if (status === "increase") return invert ? "text-status-safe" : "text-status-critical"
  if (status === "decrease") return invert ? "text-status-critical" : "text-status-safe"
  return "text-muted-foreground"
}

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  )
}

export function ImpactAnalysis() {
  const { metrics } = useScenario()

  const impacts = [
    {
      label: "Population Density",
      current: metrics.population,
      base: BASE_METRICS.population,
      format: (v: number) => v.toLocaleString(),
      max: 500000,
      color: "hsl(190 90% 50%)",
    },
    {
      label: "Air Quality (AQI)",
      current: metrics.aqi,
      base: BASE_METRICS.aqi,
      format: (v: number) => `${v}`,
      max: 300,
      color: metrics.aqi > 100 ? "hsl(0 72% 51%)" : metrics.aqi > 50 ? "hsl(48 96% 53%)" : "hsl(142 70% 45%)",
    },
    {
      label: "Energy Demand",
      current: metrics.energyUsage,
      base: BASE_METRICS.energyUsage,
      format: (v: number) => `${v}%`,
      max: 100,
      color: metrics.energyUsage > 80 ? "hsl(0 72% 51%)" : metrics.energyUsage > 60 ? "hsl(48 96% 53%)" : "hsl(142 70% 45%)",
    },
    {
      label: "Water & Drainage Stress",
      current: metrics.drainageStress,
      base: BASE_METRICS.drainageStress,
      format: (v: number) => `${v}%`,
      max: 100,
      color: metrics.drainageStress > 60 ? "hsl(0 72% 51%)" : metrics.drainageStress > 30 ? "hsl(48 96% 53%)" : "hsl(142 70% 45%)",
    },
    {
      label: "Traffic Congestion",
      current: metrics.trafficCongestion,
      base: BASE_METRICS.trafficCongestion,
      format: (v: number) => `${v}%`,
      max: 100,
      color: metrics.trafficCongestion > 70 ? "hsl(0 72% 51%)" : metrics.trafficCongestion > 50 ? "hsl(48 96% 53%)" : "hsl(142 70% 45%)",
    },
    {
      label: "Infrastructure Stress",
      current: metrics.infrastructureStress,
      base: BASE_METRICS.infrastructureStress,
      format: (v: number) => `${v}%`,
      max: 100,
      color: metrics.infrastructureStress > 60 ? "hsl(0 72% 51%)" : metrics.infrastructureStress > 35 ? "hsl(48 96% 53%)" : "hsl(142 70% 45%)",
    },
  ]

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-xs font-semibold text-foreground">Impact Analysis</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">Real-time scenario impact assessment</p>
      </div>
      <div className="divide-y divide-border">
        {impacts.map((impact) => {
          const status = getChangeStatus(impact.current, impact.base)
          const changePct = Math.round(((impact.current - impact.base) / impact.base) * 100)

          return (
            <div key={impact.label} className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-foreground">{impact.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-foreground">{impact.format(impact.current)}</span>
                  {status !== "stable" && (
                    <div className={cn("flex items-center gap-0.5 text-[10px] font-mono", getChangeColor(status))}>
                      {status === "increase" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {changePct > 0 ? "+" : ""}{changePct}%
                    </div>
                  )}
                  {status === "stable" && (
                    <div className="flex items-center gap-0.5 text-[10px] font-mono text-muted-foreground">
                      <Minus className="h-3 w-3" />
                      {changePct}%
                    </div>
                  )}
                </div>
              </div>
              <ProgressBar value={impact.current} max={impact.max} color={impact.color} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
