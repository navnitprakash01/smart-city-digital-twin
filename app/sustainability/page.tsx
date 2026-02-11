"use client"

import { useScenario } from "@/lib/scenario-context"
import { cn } from "@/lib/utils"
import {
  Leaf,
  TrendingDown,
  TrendingUp,
  Droplets,
  Zap,
  Recycle,
  TreePine,
  Factory,
  Lightbulb,
  Wind,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  ReferenceLine,
} from "recharts"

function MetricCard({
  label,
  value,
  unit,
  trend,
  trendLabel,
  icon: Icon,
  color,
}: {
  label: string
  value: string | number
  unit: string
  trend?: number
  trendLabel?: string
  icon: typeof Leaf
  color: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
        <div className="rounded-md p-1.5" style={{ backgroundColor: `${color}15` }}>
          <Icon className="h-3.5 w-3.5" style={{ color }} />
        </div>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold font-mono text-foreground">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
      {trend !== undefined && (
        <div className="mt-2 flex items-center gap-1">
          {trend > 0 ? (
            <TrendingUp className="h-3 w-3 text-status-safe" />
          ) : (
            <TrendingDown className="h-3 w-3 text-status-critical" />
          )}
          <span className={cn("text-[10px] font-mono", trend > 0 ? "text-status-safe" : "text-status-critical")}>
            {trend > 0 ? "+" : ""}{trend}%
          </span>
          {trendLabel && <span className="text-[10px] text-muted-foreground ml-1">{trendLabel}</span>}
        </div>
      )}
    </div>
  )
}

const chartTooltipStyle = {
  contentStyle: {
    backgroundColor: "hsl(220, 18%, 7%)",
    border: "1px solid hsl(220, 15%, 16%)",
    borderRadius: "8px",
    fontSize: "11px",
    color: "hsl(210, 20%, 95%)",
  },
}

export default function SustainabilityPage() {
  const { sustainability, metrics, improvedMetrics } = useScenario()

  const emissionReduction = Math.round(
    ((metrics.carbonFootprint - improvedMetrics.carbonFootprint) / metrics.carbonFootprint) * 100
  )

  const aiSuggestions = [
    {
      icon: Zap,
      title: "Smart Grid Optimization",
      description: "Shift non-critical loads to off-peak hours. Projected savings: 18% energy reduction.",
      impact: "-18% energy",
      confidence: 89,
    },
    {
      icon: Wind,
      title: "Increase Renewable Mix",
      description: "Route additional solar capacity from Tech Park panels to downtown grid.",
      impact: "+12% renewable",
      confidence: 84,
    },
    {
      icon: Droplets,
      title: "Greywater Recycling Expansion",
      description: "Expand greywater systems to West Suburbs residential areas.",
      impact: "-15% water waste",
      confidence: 78,
    },
    {
      icon: Factory,
      title: "Industrial Emission Controls",
      description: "Enforce Stage-2 emission filters in Industrial Zone during peak pollution hours.",
      impact: "-22% emissions",
      confidence: 91,
    },
  ]

  const PIE_COLORS = ["hsl(48, 96%, 53%)", "hsl(190, 90%, 50%)", "hsl(220, 15%, 40%)", "hsl(25, 95%, 53%)"]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-safe/10">
          <Leaf className="h-5 w-5 text-status-safe" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Sustainability</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Environmental impact analytics & AI optimization</p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard
          label="Carbon Emissions"
          value={sustainability.carbonEmissions.current}
          unit="t/day"
          trend={-emissionReduction}
          trendLabel="with AI"
          icon={Factory}
          color="hsl(0, 72%, 51%)"
        />
        <MetricCard
          label="Energy Efficiency"
          value={sustainability.energyEfficiency.current}
          unit="%"
          trend={sustainability.energyEfficiency.withAI - sustainability.energyEfficiency.current}
          trendLabel="potential"
          icon={Zap}
          color="hsl(48, 96%, 53%)"
        />
        <MetricCard
          label="Water Saved"
          value={sustainability.waterConservation.saved}
          unit={"ML/day"}
          icon={Droplets}
          color="hsl(190, 90%, 50%)"
        />
        <MetricCard
          label="Renewable Energy"
          value={sustainability.renewableEnergy.percentage}
          unit="%"
          trend={sustainability.renewableEnergy.trend}
          trendLabel="this month"
          icon={Wind}
          color="hsl(142, 70%, 45%)"
        />
        <MetricCard
          label="Recycling Rate"
          value={sustainability.wasteRecycling.rate}
          unit="%"
          trend={sustainability.wasteRecycling.trend}
          trendLabel="this month"
          icon={Recycle}
          color="hsl(25, 95%, 53%)"
        />
        <MetricCard
          label="Green Coverage"
          value={sustainability.greenCoverage.percentage}
          unit="%"
          icon={TreePine}
          color="hsl(142, 70%, 45%)"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Emissions Chart */}
        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="text-xs font-semibold text-foreground mb-1">Monthly Carbon Emissions</h3>
          <p className="text-[10px] text-muted-foreground mb-4">Target: {sustainability.carbonEmissions.target} t/day</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sustainability.monthlyEmissions}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 14%)" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(215, 15%, 55%)" }} axisLine={false} tickLine={false} />
                <Tooltip {...chartTooltipStyle} />
                <ReferenceLine y={800} stroke="hsl(142, 70%, 45%)" strokeDasharray="5 5" label={{ value: "Target", fontSize: 10, fill: "hsl(142, 70%, 45%)", position: "right" }} />
                <Bar dataKey="emissions" fill="hsl(25, 95%, 53%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Energy Breakdown */}
        <div className="rounded-xl border border-border bg-card p-4">
          <h3 className="text-xs font-semibold text-foreground mb-1">Energy Source Breakdown</h3>
          <p className="text-[10px] text-muted-foreground mb-4">Current distribution by source type</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sustainability.energyBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="source"
                >
                  {sustainability.energyBreakdown.map((entry, index) => (
                    <Cell key={`cell-${entry.source}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip {...chartTooltipStyle} />
                <Legend
                  wrapperStyle={{ fontSize: "11px" }}
                  formatter={(value: string) => <span style={{ color: "hsl(210, 20%, 75%)" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Lightbulb className="h-4 w-4 text-status-risk" />
          <h3 className="text-xs font-semibold text-foreground">AI Sustainability Recommendations</h3>
          <span className="ml-auto text-[10px] text-muted-foreground">{aiSuggestions.length} suggestions</span>
        </div>
        <div className="grid grid-cols-1 gap-0 divide-y divide-border lg:grid-cols-2 lg:divide-y-0 lg:divide-x">
          {aiSuggestions.map((suggestion, index) => (
            <div
              key={suggestion.title}
              className={cn(
                "px-4 py-4 transition-all hover:bg-secondary/20 animate-slide-in",
                index >= 2 && "lg:border-t lg:border-border"
              )}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-status-safe/10">
                  <suggestion.icon className="h-4 w-4 text-status-safe" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-semibold text-foreground">{suggestion.title}</h4>
                    <span className="rounded-full bg-status-safe/10 px-2 py-0.5 text-[8px] font-bold text-status-safe uppercase">
                      {suggestion.impact}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">{suggestion.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1 w-10 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${suggestion.confidence}%` }} />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground">{suggestion.confidence}% confidence</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
