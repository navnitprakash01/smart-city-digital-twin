"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { useState } from "react"
import {
  ShieldAlert,
  AlertTriangle,
  Info,
  MapPin,
  Clock,
  CheckCircle2,
  Filter,
  Radio,
} from "lucide-react"
import type { PriorityLevel, AlertStatus } from "@/lib/simulation-data"
import { CityMap } from "@/components/city-map"

const priorityConfig = {
  urgent: {
    icon: ShieldAlert,
    color: "text-status-critical",
    bg: "bg-status-critical/10",
    border: "border-status-critical/30",
    dot: "bg-status-critical",
  },
  high: {
    icon: AlertTriangle,
    color: "text-status-high",
    bg: "bg-status-high/10",
    border: "border-status-high/30",
    dot: "bg-status-high",
  },
  medium: {
    icon: Info,
    color: "text-status-risk",
    bg: "bg-status-risk/10",
    border: "border-status-risk/30",
    dot: "bg-status-risk",
  },
}

function formatTimestamp(ts: string) {
  const d = new Date(ts)
  const diff = Date.now() - d.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "Just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export default function AlertsPage() {
  const { alerts } = useScenario()
  const [filterPriority, setFilterPriority] = useState<PriorityLevel | "all">("all")
  const [filterStatus, setFilterStatus] = useState<AlertStatus | "all">("all")
  const [showMap, setShowMap] = useState(false)

  const filtered = alerts.filter((a) => {
    if (filterPriority !== "all" && a.priority !== filterPriority) return false
    if (filterStatus !== "all" && a.status !== filterStatus) return false
    return true
  })

  const activeCount = alerts.filter((a) => a.status === "active").length
  const urgentCount = alerts.filter((a) => a.priority === "urgent" && a.status === "active").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-critical/10">
            <ShieldAlert className="h-5 w-5 text-status-critical" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Alerts & Emergency</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Emergency Operations Center</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {urgentCount > 0 && (
            <div className="flex items-center gap-2 rounded-lg bg-status-critical/10 border border-status-critical/30 px-3 py-2 animate-pulse-glow">
              <Radio className="h-3.5 w-3.5 text-status-critical animate-pulse" />
              <span className="text-xs font-semibold text-status-critical">{urgentCount} Critical</span>
            </div>
          )}
          <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Active</span>
            <span className="text-sm font-bold font-mono text-foreground">{activeCount}</span>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Alerts", value: alerts.length, color: "text-foreground" },
          { label: "Active", value: activeCount, color: activeCount > 0 ? "text-status-high" : "text-status-safe" },
          { label: "Urgent", value: urgentCount, color: urgentCount > 0 ? "text-status-critical" : "text-muted-foreground" },
          { label: "Resolved", value: alerts.filter((a) => a.status === "resolved").length, color: "text-status-safe" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{stat.label}</span>
            <p className={cn("text-2xl font-bold font-mono mt-1", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <div className="flex gap-2">
          {(["all", "urgent", "high", "medium"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFilterPriority(p)}
              className={cn(
                "rounded-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all",
                filterPriority === p
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-card text-muted-foreground border border-border hover:text-foreground"
              )}
            >
              {p === "all" ? "All Priorities" : p}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex gap-2">
          {(["all", "active", "resolved"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilterStatus(s)}
              className={cn(
                "rounded-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all",
                filterStatus === s
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-card text-muted-foreground border border-border hover:text-foreground"
              )}
            >
              {s === "all" ? "All Status" : s}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowMap(!showMap)}
          className={cn(
            "ml-auto rounded-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all border",
            showMap
              ? "bg-primary/10 text-primary border-primary/30"
              : "bg-card text-muted-foreground border-border hover:text-foreground"
          )}
        >
          <MapPin className="h-3 w-3 inline mr-1" />
          Map View
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Alert Timeline */}
        <div className={cn("space-y-0", showMap ? "xl:col-span-2" : "xl:col-span-3")}>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {filtered.length === 0 ? (
              <div className="px-4 py-12 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-status-safe/30" />
                <p className="mt-3 text-xs text-muted-foreground">No alerts match your filters</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {filtered.map((alert, index) => {
                  const config = priorityConfig[alert.priority]
                  const Icon = config.icon
                  const isResolved = alert.status === "resolved"

                  return (
                    <div
                      key={alert.id}
                      className={cn(
                        "flex items-start gap-4 px-4 py-4 transition-all duration-300 hover:bg-secondary/20 animate-slide-in",
                        !isResolved && alert.priority === "urgent" && "border-l-2 border-l-status-critical",
                        !isResolved && alert.priority === "high" && "border-l-2 border-l-status-high",
                        isResolved && "opacity-60"
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {/* Timeline dot */}
                      <div className="flex flex-col items-center gap-1 pt-1">
                        <div className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg",
                          isResolved ? "bg-secondary" : config.bg
                        )}>
                          {isResolved ? (
                            <CheckCircle2 className="h-4 w-4 text-status-safe" />
                          ) : (
                            <Icon className={cn("h-4 w-4", config.color)} />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className={cn("text-sm font-semibold", isResolved ? "text-muted-foreground" : "text-foreground")}>
                            {alert.title}
                          </h4>
                          <span className={cn(
                            "rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider",
                            isResolved ? "bg-status-safe/10 text-status-safe" : cn(config.bg, config.color)
                          )}>
                            {isResolved ? "Resolved" : alert.priority}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{alert.description}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {alert.location}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTimestamp(alert.timestamp)}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Map Panel */}
        {showMap && (
          <div className="xl:col-span-1">
            <div className="sticky top-6">
              <CityMap showCritical />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
