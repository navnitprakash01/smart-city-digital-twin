"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import { Brain, TrendingUp, AlertTriangle, Info } from "lucide-react"

const typeConfig = {
  prediction: { icon: TrendingUp, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  warning: { icon: AlertTriangle, color: "text-status-risk", bg: "bg-status-risk/10", border: "border-status-risk/20" },
  info: { icon: Info, color: "text-muted-foreground", bg: "bg-secondary", border: "border-border" },
}

export function AIInsights() {
  const { insights } = useScenario()

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
          <Brain className="h-3.5 w-3.5 text-primary" />
        </div>
        <h3 className="text-xs font-semibold text-foreground">AI Insights</h3>
        <span className="ml-auto text-[10px] text-muted-foreground font-mono">Real-time Analysis</span>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        {insights.map((insight, index) => {
          const config = typeConfig[insight.type]
          const Icon = config.icon
          return (
            <div
              key={insight.id}
              className={cn(
                "border-b border-border px-4 py-3 transition-all duration-300 hover:bg-secondary/30 animate-slide-in",
              )}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md", config.bg)}>
                  <Icon className={cn("h-3 w-3", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground leading-relaxed">{insight.message}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1 w-12 overflow-hidden rounded-full bg-secondary">
                        <div
                          className={cn("h-full rounded-full", config.bg.replace("/10", ""))}
                          style={{ width: `${insight.confidence}%`, backgroundColor: `hsl(var(--primary))` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {formatTime(insight.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function formatTime(ts: string) {
  const d = new Date(ts)
  const diff = Date.now() - d.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "Just now"
  if (mins < 60) return `${mins}m ago`
  return `${Math.floor(mins / 60)}h ago`
}
