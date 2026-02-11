"use client"

import { createContext, useContext, useState, useMemo, type ReactNode } from "react"
import {
  type ScenarioConfig,
  type CityMetrics,
  calculateMetrics,
  calculateImprovedMetrics,
  getCityStatus,
  generateInsights,
  generateActions,
  generateAlerts,
  getZoneRisks,
  getSustainabilityData,
} from "./simulation-data"

interface ScenarioContextValue {
  scenario: ScenarioConfig
  setScenario: (s: ScenarioConfig) => void
  updateScenario: (partial: Partial<ScenarioConfig>) => void
  metrics: CityMetrics
  improvedMetrics: CityMetrics
  cityStatus: ReturnType<typeof getCityStatus>
  insights: ReturnType<typeof generateInsights>
  actions: ReturnType<typeof generateActions>
  alerts: ReturnType<typeof generateAlerts>
  zones: ReturnType<typeof getZoneRisks>
  sustainability: ReturnType<typeof getSustainabilityData>
}

const ScenarioContext = createContext<ScenarioContextValue | null>(null)

export function ScenarioProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<ScenarioConfig>({
    disaster: "none",
    intensity: "low",
    population: "normal",
    timeOfDay: "morning",
  })

  const value = useMemo(() => {
    const metrics = calculateMetrics(scenario)
    const improvedMetrics = calculateImprovedMetrics(metrics)
    const cityStatus = getCityStatus(metrics)
    const insights = generateInsights(scenario, metrics)
    const actions = generateActions(scenario, metrics)
    const alerts = generateAlerts(scenario, metrics)
    const zones = getZoneRisks(scenario)
    const sustainability = getSustainabilityData(metrics)

    return {
      scenario,
      setScenario,
      updateScenario: (partial: Partial<ScenarioConfig>) =>
        setScenario((prev) => ({ ...prev, ...partial })),
      metrics,
      improvedMetrics,
      cityStatus,
      insights,
      actions,
      alerts,
      zones,
      sustainability,
    }
  }, [scenario])

  return <ScenarioContext.Provider value={value}>{children}</ScenarioContext.Provider>
}

export function useScenario() {
  const ctx = useContext(ScenarioContext)
  if (!ctx) throw new Error("useScenario must be used within ScenarioProvider")
  return ctx
}
