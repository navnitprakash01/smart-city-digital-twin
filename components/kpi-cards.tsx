"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { Users, Wind, Zap, Droplets, Car, Building2 } from "lucide-react"
import { useEffect, useState } from "react"

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const duration = 600
    const steps = 30
    const stepValue = (value - display) / steps
    let current = display
    let step = 0

    const timer = setInterval(() => {
      step++
      current += stepValue
      setDisplay(Math.round(current))
      if (step >= steps) {
        setDisplay(value)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span className="animate-count-up">
      {display.toLocaleString()}{suffix}
    </span>
  )
}

function getMetricStatus(value: number, thresholds: [number, number, number]) {
  if (value <= thresholds[0]) return "safe"
  if (value <= thresholds[1]) return "risk"
  if (value <= thresholds[2]) return "high"
  return "critical"
}

const statusColors = {
  safe: "text-status-safe",
  risk: "text-status-risk",
  high: "text-status-high",
  critical: "text-status-critical",
}

const statusBg = {
  safe: "bg-status-safe/10",
  risk: "bg-status-risk/10",
  high: "bg-status-high/10",
  critical: "bg-status-critical/10",
}

export function KPICards() {
  const { metrics } = useScenario()

  const kpis = [
    {
      label: "Population",
      value: metrics.population,
      suffix: "",
      icon: Users,
      status: getMetricStatus(metrics.population, [300000, 350000, 400000]),
      subLabel: "Active residents",
    },
    {
      label: "Air Quality",
      value: metrics.aqi,
      suffix: " AQI",
      icon: Wind,
      status: getMetricStatus(metrics.aqi, [50, 100, 200]),
      subLabel: metrics.aqi <= 50 ? "Good" : metrics.aqi <= 100 ? "Moderate" : metrics.aqi <= 200 ? "Unhealthy" : "Hazardous",
    },
    {
      label: "Energy Load",
      value: metrics.energyUsage,
      suffix: "%",
      icon: Zap,
      status: getMetricStatus(metrics.energyUsage, [60, 75, 90]),
      subLabel: "Grid capacity",
    },
    {
      label: "Water Usage",
      value: metrics.waterUsage,
      suffix: "%",
      icon: Droplets,
      status: getMetricStatus(metrics.waterUsage, [50, 70, 85]),
      subLabel: "Supply utilization",
    },
    {
      label: "Traffic",
      value: metrics.trafficCongestion,
      suffix: "%",
      icon: Car,
      status: getMetricStatus(metrics.trafficCongestion, [40, 60, 80]),
      subLabel: "Congestion level",
    },
    {
      label: "Infrastructure",
      value: metrics.infrastructureStress,
      suffix: "%",
      icon: Building2,
      status: getMetricStatus(metrics.infrastructureStress, [30, 50, 70]),
      subLabel: "Stress level",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className={cn(
            "rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/20",
            kpi.status === "critical" && "border-status-critical/30 glow-red",
            kpi.status === "high" && "border-status-high/30"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{kpi.label}</span>
            <div className={cn("rounded-md p-1.5", statusBg[kpi.status])}>
              <kpi.icon className={cn("h-3.5 w-3.5", statusColors[kpi.status])} />
            </div>
          </div>
          <div className={cn("mt-2 text-2xl font-bold font-mono tracking-tight", statusColors[kpi.status])}>
            <AnimatedNumber value={kpi.value} suffix={kpi.suffix} />
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">{kpi.subLabel}</p>
        </div>
      ))}
    </div>
  )
}
