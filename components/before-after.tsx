"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { ArrowRight, ArrowDown, Shield } from "lucide-react"

export function BeforeAfterComparison() {
  const { metrics, improvedMetrics, scenario } = useScenario()

  // Only show meaningful comparisons when a disaster is active
  if (scenario.disaster === "none") {
    return (
      <div className="rounded-xl border border-border bg-card px-4 py-8 text-center">
        <Shield className="mx-auto h-8 w-8 text-muted-foreground/30" />
        <p className="mt-3 text-xs text-muted-foreground">
          Select a disaster scenario to see Before vs After AI comparison
        </p>
      </div>
    )
  }

  const comparisons = [
    {
      label: "Population Risk",
      before: metrics.infrastructureStress,
      after: improvedMetrics.infrastructureStress,
      suffix: "%",
    },
    {
      label: "Traffic Congestion",
      before: metrics.trafficCongestion,
      after: improvedMetrics.trafficCongestion,
      suffix: "%",
    },
    {
      label: "Energy Overload",
      before: metrics.energyUsage,
      after: improvedMetrics.energyUsage,
      suffix: "%",
    },
    {
      label: "Air Quality (AQI)",
      before: metrics.aqi,
      after: improvedMetrics.aqi,
      suffix: "",
    },
    {
      label: "Drainage Stress",
      before: metrics.drainageStress,
      after: improvedMetrics.drainageStress,
      suffix: "%",
    },
    {
      label: "Carbon Emissions",
      before: metrics.carbonFootprint,
      after: improvedMetrics.carbonFootprint,
      suffix: "t",
    },
  ]

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Shield className="h-4 w-4 text-primary" />
        <h3 className="text-xs font-semibold text-foreground">Before vs After AI Actions</h3>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 mb-3">
          <div className="text-[10px] uppercase tracking-wider text-status-critical font-semibold">Without AI</div>
          <div className="text-[10px] uppercase tracking-wider text-status-safe font-semibold">With AI Actions</div>
        </div>
        <div className="space-y-3">
          {comparisons.map((item) => {
            const improvement = Math.round(((item.before - item.after) / item.before) * 100)
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-muted-foreground">{item.label}</span>
                  <span className="text-[10px] font-mono text-status-safe">-{improvement}%</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {/* Before */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-bold text-status-critical">{item.before}{item.suffix}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-status-critical/60 transition-all duration-700"
                        style={{ width: `${Math.min(100, (item.before / (item.label === "Carbon Emissions" ? 2000 : item.label === "Air Quality (AQI)" ? 300 : 100)) * 100)}%` }}
                      />
                    </div>
                  </div>
                  {/* After */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-bold text-status-safe">{item.after}{item.suffix}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-status-safe/60 transition-all duration-700"
                        style={{ width: `${Math.min(100, (item.after / (item.label === "Carbon Emissions" ? 2000 : item.label === "Air Quality (AQI)" ? 300 : 100)) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
