"use client"

import { useScenario } from "@/lib/scenario-context"
import { CRITICAL_PLACES, type CriticalPlace } from "@/lib/simulation-data"
import { cn } from "@/lib/utils"
import { useState } from "react"

function getRiskColor(risk: number) {
  if (risk < 20) return "hsl(142 70% 45%)"
  if (risk < 40) return "hsl(48 96% 53%)"
  if (risk < 65) return "hsl(25 95% 53%)"
  return "hsl(0 72% 51%)"
}

function getRiskOpacity(risk: number) {
  return 0.12 + (risk / 100) * 0.35
}

function getRiskGlow(risk: number) {
  if (risk < 20) return ""
  if (risk < 40) return "glow-yellow"
  if (risk < 65) return "glow-orange"
  return "glow-red"
}

function getPlaceIcon(type: CriticalPlace["type"]) {
  switch (type) {
    case "hospital": return "H"
    case "police": return "P"
    case "fire": return "F"
    case "shelter": return "S"
    case "relief": return "R"
    case "power": return "E"
    case "water": return "W"
  }
}

function getPlaceColor(type: CriticalPlace["type"]) {
  switch (type) {
    case "hospital": return "bg-red-500/80 text-red-50"
    case "police": return "bg-blue-500/80 text-blue-50"
    case "fire": return "bg-orange-500/80 text-orange-50"
    case "shelter": return "bg-emerald-500/80 text-emerald-50"
    case "relief": return "bg-amber-500/80 text-amber-50"
    case "power": return "bg-yellow-400/80 text-yellow-950"
    case "water": return "bg-cyan-500/80 text-cyan-50"
  }
}

export function CityMap({ showCritical = false }: { showCritical?: boolean }) {
  const { zones, scenario, cityStatus } = useScenario()
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)
  const isEmergency = scenario.disaster !== "none"

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-xl overflow-hidden bg-[hsl(220,22%,6%)] border border-border">
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(190 90% 50%)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Road network (simplified lines) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Major roads */}
        <line x1="50" y1="0" x2="50" y2="100" stroke="hsl(220 15% 18%)" strokeWidth="0.4" />
        <line x1="0" y1="45" x2="100" y2="45" stroke="hsl(220 15% 18%)" strokeWidth="0.4" />
        <line x1="25" y1="0" x2="25" y2="100" stroke="hsl(220 15% 14%)" strokeWidth="0.3" />
        <line x1="75" y1="0" x2="75" y2="100" stroke="hsl(220 15% 14%)" strokeWidth="0.3" />
        <line x1="0" y1="25" x2="100" y2="25" stroke="hsl(220 15% 14%)" strokeWidth="0.3" />
        <line x1="0" y1="70" x2="100" y2="70" stroke="hsl(220 15% 14%)" strokeWidth="0.3" />
        {/* Diagonal */}
        <line x1="10" y1="10" x2="90" y2="90" stroke="hsl(220 15% 12%)" strokeWidth="0.2" />
      </svg>

      {/* Zones */}
      {zones.map((zone) => {
        const isHovered = hoveredZone === zone.id
        const color = getRiskColor(zone.riskLevel)
        const opacity = getRiskOpacity(zone.riskLevel)

        return (
          <div
            key={zone.id}
            className={cn(
              "absolute rounded-md border transition-all duration-500 cursor-pointer",
              zone.riskLevel >= 40 && isEmergency && "animate-pulse-glow",
              getRiskGlow(zone.riskLevel),
              isHovered ? "z-20" : "z-10"
            )}
            style={{
              left: `${zone.x}%`,
              top: `${zone.y}%`,
              width: `${zone.width}%`,
              height: `${zone.height}%`,
              backgroundColor: color,
              opacity: isHovered ? opacity + 0.15 : opacity,
              borderColor: color,
              borderWidth: isHovered ? 2 : 1,
            }}
            onMouseEnter={() => setHoveredZone(zone.id)}
            onMouseLeave={() => setHoveredZone(null)}
          >
            {/* Zone label */}
            <div
              className={cn(
                "absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-200",
                isHovered ? "opacity-100" : "opacity-60"
              )}
            >
              <span className="text-[10px] font-semibold text-foreground drop-shadow-lg whitespace-nowrap">
                {zone.name}
              </span>
              <span
                className="text-[9px] font-mono font-bold mt-0.5 drop-shadow-lg"
                style={{ color }}
              >
                {zone.riskLevel}% risk
              </span>
            </div>
          </div>
        )
      })}

      {/* Critical places */}
      {(showCritical || isEmergency) &&
        CRITICAL_PLACES.map((place) => (
          <div
            key={place.id}
            className={cn(
              "absolute z-30 flex items-center justify-center transition-all duration-300",
              isEmergency && "animate-pulse"
            )}
            style={{
              left: `${place.x}%`,
              top: `${place.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            title={place.name}
          >
            <div
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold shadow-lg",
                getPlaceColor(place.type)
              )}
            >
              {getPlaceIcon(place.type)}
            </div>
          </div>
        ))}

      {/* City status badge */}
      <div className="absolute top-3 left-3 z-30">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm border",
            cityStatus === "normal" && "bg-status-safe/10 text-status-safe border-status-safe/30",
            cityStatus === "warning" && "bg-status-risk/10 text-status-risk border-status-risk/30",
            cityStatus === "emergency" && "bg-status-critical/10 text-status-critical border-status-critical/30 animate-pulse-glow"
          )}
        >
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              cityStatus === "normal" && "bg-status-safe",
              cityStatus === "warning" && "bg-status-risk",
              cityStatus === "emergency" && "bg-status-critical animate-pulse"
            )}
          />
          {cityStatus === "normal" ? "City Normal" : cityStatus === "warning" ? "Warning" : "Emergency"}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 z-30 flex items-center gap-3 rounded-lg bg-card/80 backdrop-blur-sm px-3 py-2 border border-border">
        <span className="text-[9px] text-muted-foreground">Risk:</span>
        {[
          { label: "Safe", color: "bg-status-safe" },
          { label: "Risk", color: "bg-status-risk" },
          { label: "High", color: "bg-status-high" },
          { label: "Critical", color: "bg-status-critical" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className={cn("h-2 w-2 rounded-full", item.color)} />
            <span className="text-[9px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
