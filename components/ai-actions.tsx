"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { ShieldAlert, AlertTriangle, Info, Zap } from "lucide-react"

const priorityConfig = {
  urgent: {
    icon: ShieldAlert,
    color: "text-status-critical",
    bg: "bg-status-critical/10",
    border: "border-status-critical/30",
    label: "URGENT",
    glow: "glow-red",
  },
  high: {
    icon: AlertTriangle,
    color: "text-status-high",
    bg: "bg-status-high/10",
    border: "border-status-high/30",
    label: "HIGH",
    glow: "glow-orange",
  },
  medium: {
    icon: Info,
    color: "text-status-risk",
    bg: "bg-status-risk/10",
    border: "border-status-risk/30",
    label: "MEDIUM",
    glow: "glow-yellow",
  },
}

export function AIActions() {
  const { actions } = useScenario()

  const urgentActions = actions.filter((a) => a.priority === "urgent")
  const highActions = actions.filter((a) => a.priority === "high")
  const mediumActions = actions.filter((a) => a.priority === "medium")

  const grouped = [
    { label: "Urgent Actions", actions: urgentActions, priority: "urgent" as const },
    { label: "High Priority", actions: highActions, priority: "high" as const },
    { label: "Medium Priority", actions: mediumActions, priority: "medium" as const },
  ]

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
          <Zap className="h-3.5 w-3.5 text-primary" />
        </div>
        <h3 className="text-xs font-semibold text-foreground">AI Recommended Actions</h3>
        <span className="ml-auto text-[10px] text-muted-foreground">{actions.length} actions</span>
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        {grouped.map(
          (group) =>
            group.actions.length > 0 && (
              <div key={group.label}>
                <div className="px-4 py-2 bg-secondary/30">
                  <span className={cn("text-[10px] font-semibold uppercase tracking-wider", priorityConfig[group.priority].color)}>
                    {group.label} ({group.actions.length})
                  </span>
                </div>
                {group.actions.map((action, index) => {
                  const config = priorityConfig[action.priority]
                  const Icon = config.icon
                  return (
                    <div
                      key={action.id}
                      className={cn(
                        "border-b border-border px-4 py-3 transition-all duration-300 hover:bg-secondary/20 animate-slide-in",
                        action.priority === "urgent" && "border-l-2 border-l-status-critical"
                      )}
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", config.bg)}>
                          <Icon className={cn("h-3.5 w-3.5", config.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-semibold text-foreground">{action.title}</h4>
                            <span className={cn("rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider", config.bg, config.color)}>
                              {config.label}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">{action.description}</p>
                          <div className="mt-2 rounded-md bg-secondary/50 px-2.5 py-1.5">
                            <p className="text-[10px] text-muted-foreground">
                              <span className="font-semibold text-foreground/70">Reason:</span> {action.reason}
                            </p>
                          </div>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="h-1 w-10 overflow-hidden rounded-full bg-secondary">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${action.confidence}%` }}
                              />
                            </div>
                            <span className="text-[10px] font-mono text-muted-foreground">
                              {action.confidence}% confidence
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
        )}
        {actions.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-xs text-muted-foreground">No actions required. All systems nominal.</p>
          </div>
        )}
      </div>
    </div>
  )
}
