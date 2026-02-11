"use client"

import { ScenarioControls } from "@/components/scenario-controls"
import { CityMap } from "@/components/city-map"
import { ImpactAnalysis } from "@/components/impact-analysis"
import { AIActions } from "@/components/ai-actions"
import { BeforeAfterComparison } from "@/components/before-after"
import { FlaskConical } from "lucide-react"

export default function WhatIfPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <FlaskConical className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">What-If Analyzer</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Simulate future scenarios and preview AI-recommended responses
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
        {/* Scenario Controls - Left Panel */}
        <div className="xl:col-span-1">
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Simulation Parameters
            </h3>
            <ScenarioControls />
          </div>
        </div>

        {/* Main Content */}
        <div className="xl:col-span-3 space-y-6">
          {/* Map + Impact side by side */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CityMap showCritical />
            <ImpactAnalysis />
          </div>

          {/* Before/After + AI Actions */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <BeforeAfterComparison />
            <AIActions />
          </div>
        </div>
      </div>
    </div>
  )
}
