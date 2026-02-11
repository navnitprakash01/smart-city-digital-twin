"use client"

import { useScenario } from "@/lib/scenario-context"
import type { DisasterType, IntensityLevel, PopulationChange, TimeOfDay } from "@/lib/simulation-data"
import { cn } from "@/lib/utils"
import { CloudRain, Waves, Sun, Wind, Ban, Users, Clock, Gauge } from "lucide-react"

const disasters: { value: DisasterType; label: string; icon: typeof CloudRain }[] = [
  { value: "none", label: "None", icon: Ban },
  { value: "heavy-rain", label: "Heavy Rain", icon: CloudRain },
  { value: "flood", label: "Flood", icon: Waves },
  { value: "heat-wave", label: "Heat Wave", icon: Sun },
  { value: "air-pollution", label: "Air Pollution", icon: Wind },
]

const intensities: { value: IntensityLevel; label: string; color: string }[] = [
  { value: "low", label: "Low", color: "bg-status-safe text-status-safe" },
  { value: "medium", label: "Medium", color: "bg-status-risk text-status-risk" },
  { value: "extreme", label: "Extreme", color: "bg-status-critical text-status-critical" },
]

const populations: { value: PopulationChange; label: string }[] = [
  { value: "normal", label: "Normal" },
  { value: "10", label: "+10%" },
  { value: "25", label: "+25%" },
  { value: "50", label: "+50%" },
]

const times: { value: TimeOfDay; label: string; desc: string }[] = [
  { value: "morning", label: "Morning", desc: "Peak commute" },
  { value: "afternoon", label: "Afternoon", desc: "Heat + energy" },
  { value: "evening", label: "Evening", desc: "Crowd peak" },
  { value: "night", label: "Night", desc: "Low visibility" },
]

export function ScenarioControls() {
  const { scenario, updateScenario } = useScenario()

  return (
    <div className="space-y-5">
      {/* Disaster Selector */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <CloudRain className="h-3.5 w-3.5 text-muted-foreground" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Disaster Simulation</h4>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {disasters.map((d) => (
            <button
              key={d.value}
              onClick={() => updateScenario({ disaster: d.value })}
              type="button"
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-[10px] font-medium transition-all duration-200",
                scenario.disaster === d.value
                  ? "border-primary bg-primary/10 text-primary glow-cyan"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
              )}
            >
              <d.icon className="h-4 w-4" />
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Intensity */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Gauge className="h-3.5 w-3.5 text-muted-foreground" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Intensity Level</h4>
        </div>
        <div className="flex gap-2">
          {intensities.map((i) => (
            <button
              key={i.value}
              onClick={() => updateScenario({ intensity: i.value })}
              type="button"
              className={cn(
                "flex-1 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all duration-200",
                scenario.intensity === i.value
                  ? cn("border-primary/50", i.color.split(" ")[1], "bg-primary/10")
                  : "border-border bg-card text-muted-foreground hover:border-primary/30"
              )}
            >
              {i.label}
            </button>
          ))}
        </div>
      </div>

      {/* Population */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-3.5 w-3.5 text-muted-foreground" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Population Change</h4>
        </div>
        <div className="flex gap-2">
          {populations.map((p) => (
            <button
              key={p.value}
              onClick={() => updateScenario({ population: p.value })}
              type="button"
              className={cn(
                "flex-1 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all duration-200",
                scenario.population === p.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Time of Day */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Time of Day</h4>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {times.map((t) => (
            <button
              key={t.value}
              onClick={() => updateScenario({ timeOfDay: t.value })}
              type="button"
              className={cn(
                "flex flex-col items-start rounded-lg border px-3 py-2.5 transition-all duration-200",
                scenario.timeOfDay === t.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30"
              )}
            >
              <span className="text-xs font-medium">{t.label}</span>
              <span className="text-[10px] opacity-60">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
