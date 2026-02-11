// ========================
// SIMULATION ENGINE & DATA
// ========================

export type DisasterType = "none" | "heavy-rain" | "flood" | "heat-wave" | "air-pollution"
export type IntensityLevel = "low" | "medium" | "extreme"
export type PopulationChange = "normal" | "10" | "25" | "50"
export type TimeOfDay = "morning" | "afternoon" | "evening" | "night"
export type PriorityLevel = "urgent" | "high" | "medium"
export type CityStatus = "normal" | "warning" | "emergency"
export type AlertStatus = "active" | "resolved"

export interface CityMetrics {
  population: number
  aqi: number
  energyUsage: number
  waterUsage: number
  trafficCongestion: number
  infrastructureStress: number
  carbonFootprint: number
  drainageStress: number
}

export interface ScenarioConfig {
  disaster: DisasterType
  intensity: IntensityLevel
  population: PopulationChange
  timeOfDay: TimeOfDay
}

export interface AIInsight {
  id: string
  message: string
  confidence: number
  type: "prediction" | "warning" | "info"
  timestamp: string
}

export interface AIAction {
  id: string
  priority: PriorityLevel
  title: string
  description: string
  reason: string
  confidence: number
}

export interface Alert {
  id: string
  title: string
  description: string
  priority: PriorityLevel
  status: AlertStatus
  timestamp: string
  location: string
}

export interface MapZone {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  type: "residential" | "commercial" | "industrial" | "park" | "infrastructure"
  riskLevel: number // 0-100
}

export interface CriticalPlace {
  id: string
  name: string
  type: "hospital" | "shelter" | "police" | "fire" | "relief" | "power" | "water"
  x: number
  y: number
  active: boolean
}

// Base city metrics (normal conditions)
export const BASE_METRICS: CityMetrics = {
  population: 285400,
  aqi: 42,
  energyUsage: 64,
  waterUsage: 58,
  trafficCongestion: 32,
  infrastructureStress: 18,
  carbonFootprint: 1240,
  drainageStress: 15,
}

// Map zones for the digital twin
export const MAP_ZONES: MapZone[] = [
  { id: "z1", name: "Downtown Core", x: 35, y: 25, width: 18, height: 22, type: "commercial", riskLevel: 20 },
  { id: "z2", name: "Riverside District", x: 10, y: 15, width: 20, height: 18, type: "residential", riskLevel: 10 },
  { id: "z3", name: "Tech Park", x: 60, y: 10, width: 22, height: 16, type: "commercial", riskLevel: 15 },
  { id: "z4", name: "West Suburbs", x: 5, y: 50, width: 25, height: 20, type: "residential", riskLevel: 8 },
  { id: "z5", name: "Industrial Zone", x: 65, y: 55, width: 25, height: 22, type: "industrial", riskLevel: 25 },
  { id: "z6", name: "Central Park", x: 38, y: 52, width: 15, height: 14, type: "park", riskLevel: 5 },
  { id: "z7", name: "University Campus", x: 58, y: 32, width: 18, height: 16, type: "infrastructure", riskLevel: 12 },
  { id: "z8", name: "Harbor Area", x: 10, y: 70, width: 20, height: 16, type: "industrial", riskLevel: 20 },
  { id: "z9", name: "North Heights", x: 30, y: 5, width: 20, height: 16, type: "residential", riskLevel: 10 },
  { id: "z10", name: "East Market", x: 78, y: 30, width: 16, height: 18, type: "commercial", riskLevel: 18 },
]

// Critical infrastructure locations
export const CRITICAL_PLACES: CriticalPlace[] = [
  { id: "c1", name: "City General Hospital", type: "hospital", x: 40, y: 30, active: true },
  { id: "c2", name: "East Medical Center", type: "hospital", x: 72, y: 42, active: true },
  { id: "c3", name: "Central Police HQ", type: "police", x: 45, y: 25, active: true },
  { id: "c4", name: "Fire Station Alpha", type: "fire", x: 28, y: 35, active: true },
  { id: "c5", name: "Fire Station Bravo", type: "fire", x: 68, y: 60, active: true },
  { id: "c6", name: "Emergency Shelter A", type: "shelter", x: 20, y: 55, active: false },
  { id: "c7", name: "Emergency Shelter B", type: "shelter", x: 55, y: 45, active: false },
  { id: "c8", name: "Relief Center", type: "relief", x: 35, y: 60, active: false },
  { id: "c9", name: "Power Substation 1", type: "power", x: 15, y: 40, active: true },
  { id: "c10", name: "Power Substation 2", type: "power", x: 80, y: 50, active: true },
  { id: "c11", name: "Water Treatment", type: "water", x: 12, y: 75, active: true },
  { id: "c12", name: "Water Reservoir", type: "water", x: 85, y: 15, active: true },
]

// Time of day modifiers
const TIME_MODIFIERS: Record<TimeOfDay, Partial<CityMetrics>> = {
  morning: { trafficCongestion: 25, energyUsage: 15, population: 10000 },
  afternoon: { energyUsage: 20, aqi: 8, trafficCongestion: 10 },
  evening: { trafficCongestion: 30, population: 15000, energyUsage: 10 },
  night: { trafficCongestion: -15, energyUsage: -10, population: -20000 },
}

// Population change multipliers
const POPULATION_MULTIPLIERS: Record<PopulationChange, number> = {
  normal: 1,
  "10": 1.1,
  "25": 1.25,
  "50": 1.5,
}

// Disaster impact definitions
interface DisasterImpact {
  aqi: number
  energyUsage: number
  waterUsage: number
  trafficCongestion: number
  infrastructureStress: number
  drainageStress: number
  carbonFootprint: number
}

const DISASTER_IMPACTS: Record<DisasterType, Record<IntensityLevel, DisasterImpact>> = {
  none: {
    low: { aqi: 0, energyUsage: 0, waterUsage: 0, trafficCongestion: 0, infrastructureStress: 0, drainageStress: 0, carbonFootprint: 0 },
    medium: { aqi: 0, energyUsage: 0, waterUsage: 0, trafficCongestion: 0, infrastructureStress: 0, drainageStress: 0, carbonFootprint: 0 },
    extreme: { aqi: 0, energyUsage: 0, waterUsage: 0, trafficCongestion: 0, infrastructureStress: 0, drainageStress: 0, carbonFootprint: 0 },
  },
  "heavy-rain": {
    low: { aqi: -5, energyUsage: 5, waterUsage: 10, trafficCongestion: 15, infrastructureStress: 10, drainageStress: 25, carbonFootprint: 50 },
    medium: { aqi: -8, energyUsage: 12, waterUsage: 25, trafficCongestion: 35, infrastructureStress: 30, drainageStress: 55, carbonFootprint: 120 },
    extreme: { aqi: -10, energyUsage: 25, waterUsage: 45, trafficCongestion: 55, infrastructureStress: 60, drainageStress: 85, carbonFootprint: 280 },
  },
  flood: {
    low: { aqi: 5, energyUsage: 10, waterUsage: 30, trafficCongestion: 25, infrastructureStress: 25, drainageStress: 60, carbonFootprint: 150 },
    medium: { aqi: 15, energyUsage: 25, waterUsage: 50, trafficCongestion: 50, infrastructureStress: 55, drainageStress: 80, carbonFootprint: 350 },
    extreme: { aqi: 25, energyUsage: 40, waterUsage: 80, trafficCongestion: 65, infrastructureStress: 85, drainageStress: 95, carbonFootprint: 600 },
  },
  "heat-wave": {
    low: { aqi: 15, energyUsage: 20, waterUsage: 15, trafficCongestion: 5, infrastructureStress: 10, drainageStress: -5, carbonFootprint: 200 },
    medium: { aqi: 35, energyUsage: 35, waterUsage: 30, trafficCongestion: 10, infrastructureStress: 25, drainageStress: -10, carbonFootprint: 450 },
    extreme: { aqi: 60, energyUsage: 50, waterUsage: 50, trafficCongestion: 20, infrastructureStress: 45, drainageStress: -15, carbonFootprint: 750 },
  },
  "air-pollution": {
    low: { aqi: 40, energyUsage: 5, waterUsage: 0, trafficCongestion: 5, infrastructureStress: 5, drainageStress: 0, carbonFootprint: 300 },
    medium: { aqi: 80, energyUsage: 10, waterUsage: 5, trafficCongestion: 15, infrastructureStress: 15, drainageStress: 0, carbonFootprint: 600 },
    extreme: { aqi: 150, energyUsage: 20, waterUsage: 10, trafficCongestion: 30, infrastructureStress: 30, drainageStress: 0, carbonFootprint: 1000 },
  },
}

// Calculate metrics based on scenario
export function calculateMetrics(scenario: ScenarioConfig): CityMetrics {
  const base = { ...BASE_METRICS }
  const timeMod = TIME_MODIFIERS[scenario.timeOfDay]
  const popMultiplier = POPULATION_MULTIPLIERS[scenario.population]
  const disasterImpact = DISASTER_IMPACTS[scenario.disaster][scenario.intensity]

  return {
    population: Math.round((base.population + (timeMod.population || 0)) * popMultiplier),
    aqi: Math.max(0, Math.min(500, base.aqi + (timeMod.aqi || 0) + disasterImpact.aqi)),
    energyUsage: Math.min(100, base.energyUsage + (timeMod.energyUsage || 0) + disasterImpact.energyUsage),
    waterUsage: Math.min(100, base.waterUsage + disasterImpact.waterUsage),
    trafficCongestion: Math.min(100, base.trafficCongestion + (timeMod.trafficCongestion || 0) + disasterImpact.trafficCongestion),
    infrastructureStress: Math.min(100, base.infrastructureStress + disasterImpact.infrastructureStress),
    carbonFootprint: base.carbonFootprint + disasterImpact.carbonFootprint,
    drainageStress: Math.max(0, Math.min(100, base.drainageStress + disasterImpact.drainageStress)),
  }
}

// Calculate metrics with AI actions applied (improved)
export function calculateImprovedMetrics(metrics: CityMetrics): CityMetrics {
  return {
    population: metrics.population,
    aqi: Math.max(0, Math.round(metrics.aqi * 0.65)),
    energyUsage: Math.max(0, Math.round(metrics.energyUsage * 0.78)),
    waterUsage: Math.max(0, Math.round(metrics.waterUsage * 0.8)),
    trafficCongestion: Math.max(0, Math.round(metrics.trafficCongestion * 0.55)),
    infrastructureStress: Math.max(0, Math.round(metrics.infrastructureStress * 0.6)),
    carbonFootprint: Math.round(metrics.carbonFootprint * 0.7),
    drainageStress: Math.max(0, Math.round(metrics.drainageStress * 0.5)),
  }
}

// Get city status based on metrics
export function getCityStatus(metrics: CityMetrics): CityStatus {
  if (metrics.infrastructureStress > 70 || metrics.aqi > 200 || metrics.drainageStress > 80) return "emergency"
  if (metrics.infrastructureStress > 40 || metrics.aqi > 100 || metrics.trafficCongestion > 70) return "warning"
  return "normal"
}

// Get zone risk levels based on scenario
export function getZoneRisks(scenario: ScenarioConfig): MapZone[] {
  const disasterZoneImpact: Record<DisasterType, Record<string, number>> = {
    none: {},
    "heavy-rain": { residential: 15, commercial: 10, industrial: 20, park: 5, infrastructure: 25 },
    flood: { residential: 30, commercial: 25, industrial: 40, park: 10, infrastructure: 50 },
    "heat-wave": { residential: 10, commercial: 15, industrial: 25, park: 5, infrastructure: 20 },
    "air-pollution": { residential: 20, commercial: 25, industrial: 35, park: 10, infrastructure: 15 },
  }

  const intensityMult: Record<IntensityLevel, number> = { low: 0.5, medium: 1, extreme: 1.8 }

  return MAP_ZONES.map((zone) => {
    const impact = disasterZoneImpact[scenario.disaster][zone.type] || 0
    const newRisk = Math.min(100, zone.riskLevel + impact * intensityMult[scenario.intensity])
    return { ...zone, riskLevel: Math.round(newRisk) }
  })
}

// Generate AI insights based on scenario
export function generateInsights(scenario: ScenarioConfig, metrics: CityMetrics): AIInsight[] {
  const insights: AIInsight[] = []
  const now = new Date()

  if (scenario.disaster !== "none") {
    const disasterNames: Record<DisasterType, string> = {
      none: "",
      "heavy-rain": "Heavy Rainfall",
      flood: "Flooding",
      "heat-wave": "Heat Wave",
      "air-pollution": "Air Pollution Spike",
    }
    insights.push({
      id: "i1",
      message: `${disasterNames[scenario.disaster]} detected - ${scenario.intensity} intensity. Infrastructure stress at ${metrics.infrastructureStress}%.`,
      confidence: 94,
      type: "warning",
      timestamp: now.toISOString(),
    })
  }

  if (metrics.trafficCongestion > 50) {
    insights.push({
      id: "i2",
      message: `Traffic congestion critical at ${metrics.trafficCongestion}%. Recommend activating alternate routes.`,
      confidence: 88,
      type: "prediction",
      timestamp: new Date(now.getTime() - 120000).toISOString(),
    })
  }

  if (metrics.aqi > 80) {
    insights.push({
      id: "i3",
      message: `AQI rising to ${metrics.aqi}. Health advisory recommended for sensitive groups.`,
      confidence: 91,
      type: "warning",
      timestamp: new Date(now.getTime() - 300000).toISOString(),
    })
  }

  if (metrics.energyUsage > 75) {
    insights.push({
      id: "i4",
      message: `Energy demand at ${metrics.energyUsage}%. Grid overload predicted in 45 minutes.`,
      confidence: 82,
      type: "prediction",
      timestamp: new Date(now.getTime() - 600000).toISOString(),
    })
  }

  if (metrics.drainageStress > 50) {
    insights.push({
      id: "i5",
      message: `Drainage system under stress at ${metrics.drainageStress}%. Flood risk in low-lying areas.`,
      confidence: 87,
      type: "warning",
      timestamp: new Date(now.getTime() - 180000).toISOString(),
    })
  }

  if (scenario.population !== "normal") {
    insights.push({
      id: "i6",
      message: `Population surge detected (+${scenario.population}%). Public transport capacity may be exceeded.`,
      confidence: 79,
      type: "info",
      timestamp: new Date(now.getTime() - 900000).toISOString(),
    })
  }

  // Always show some baseline insights
  if (insights.length === 0) {
    insights.push(
      {
        id: "i7",
        message: "All systems operating within normal parameters. City status: Stable.",
        confidence: 96,
        type: "info",
        timestamp: now.toISOString(),
      },
      {
        id: "i8",
        message: "Traffic congestion predicted to increase by 15% in next 20 minutes based on historical patterns.",
        confidence: 74,
        type: "prediction",
        timestamp: new Date(now.getTime() - 60000).toISOString(),
      },
      {
        id: "i9",
        message: "Heavy rainfall probability: 23% within 3 hours. No action required.",
        confidence: 68,
        type: "info",
        timestamp: new Date(now.getTime() - 420000).toISOString(),
      },
    )
  }

  return insights
}

// Generate AI recommended actions
export function generateActions(scenario: ScenarioConfig, metrics: CityMetrics): AIAction[] {
  const actions: AIAction[] = []

  // URGENT actions
  if (metrics.infrastructureStress > 70) {
    actions.push({
      id: "a1",
      priority: "urgent",
      title: "Activate Emergency Protocols",
      description: "Initiate city-wide emergency response. Deploy all available first responders.",
      reason: `Infrastructure stress at ${metrics.infrastructureStress}% exceeds critical threshold.`,
      confidence: 96,
    })
  }

  if (scenario.disaster === "flood" && scenario.intensity === "extreme") {
    actions.push({
      id: "a2",
      priority: "urgent",
      title: "Evacuate Low-Lying Areas",
      description: "Begin evacuation of Riverside District and Harbor Area immediately.",
      reason: "Extreme flood conditions detected. Water levels projected to exceed safe thresholds.",
      confidence: 93,
    })
  }

  if (metrics.aqi > 200) {
    actions.push({
      id: "a3",
      priority: "urgent",
      title: "Issue Health Emergency",
      description: "Declare air quality emergency. Close outdoor venues and issue shelter-in-place advisory.",
      reason: `AQI at ${metrics.aqi} - hazardous levels for all population groups.`,
      confidence: 97,
    })
  }

  // HIGH actions
  if (metrics.trafficCongestion > 60) {
    actions.push({
      id: "a4",
      priority: "high",
      title: "Activate Traffic Diversions",
      description: "Reroute traffic from Downtown Core. Open emergency-only lanes on main highways.",
      reason: `Traffic congestion at ${metrics.trafficCongestion}% is blocking emergency vehicle routes.`,
      confidence: 85,
    })
  }

  if (metrics.energyUsage > 80) {
    actions.push({
      id: "a5",
      priority: "high",
      title: "Activate Backup Power",
      description: "Switch critical facilities to backup generators. Implement rolling conservation measures.",
      reason: `Energy demand at ${metrics.energyUsage}% approaching grid capacity limits.`,
      confidence: 88,
    })
  }

  if (scenario.disaster !== "none") {
    actions.push({
      id: "a6",
      priority: "high",
      title: "Deploy Medical Teams",
      description: "Position additional medical staff at City General Hospital and East Medical Center.",
      reason: "Disaster scenario active - anticipating increased medical emergencies.",
      confidence: 82,
    })
    actions.push({
      id: "a7",
      priority: "high",
      title: "Issue Public Warning",
      description: "Broadcast emergency alerts via all channels. Activate digital signage network.",
      reason: "Public awareness is critical for safety compliance during active disaster.",
      confidence: 90,
    })
  }

  // MEDIUM actions
  if (metrics.waterUsage > 60) {
    actions.push({
      id: "a8",
      priority: "medium",
      title: "Water Conservation Mode",
      description: "Reduce non-essential water supply. Activate water recycling at treatment plants.",
      reason: `Water usage at ${metrics.waterUsage}% - conservation measures recommended.`,
      confidence: 76,
    })
  }

  actions.push({
    id: "a9",
    priority: "medium",
    title: "Increase Monitoring Frequency",
    description: "Double sensor polling rate across all infrastructure nodes.",
    reason: "Enhanced monitoring provides earlier warning for cascading failures.",
    confidence: 84,
  })

  if (metrics.carbonFootprint > 1500) {
    actions.push({
      id: "a10",
      priority: "medium",
      title: "Emission Reduction Protocol",
      description: "Restrict heavy vehicle access to industrial zones. Increase public transit frequency.",
      reason: `Carbon emissions elevated at ${metrics.carbonFootprint} tons/day.`,
      confidence: 72,
    })
  }

  return actions
}

// Generate alerts
export function generateAlerts(scenario: ScenarioConfig, metrics: CityMetrics): Alert[] {
  const alerts: Alert[] = []
  const now = new Date()

  if (scenario.disaster !== "none") {
    const disasterNames: Record<DisasterType, string> = {
      none: "",
      "heavy-rain": "Heavy Rain Warning",
      flood: "Flood Emergency",
      "heat-wave": "Heat Wave Alert",
      "air-pollution": "Air Quality Emergency",
    }
    alerts.push({
      id: "al1",
      title: disasterNames[scenario.disaster],
      description: `${scenario.intensity.charAt(0).toUpperCase() + scenario.intensity.slice(1)} intensity disaster scenario active.`,
      priority: scenario.intensity === "extreme" ? "urgent" : scenario.intensity === "medium" ? "high" : "medium",
      status: "active",
      timestamp: now.toISOString(),
      location: "City-wide",
    })
  }

  if (metrics.trafficCongestion > 70) {
    alerts.push({
      id: "al2",
      title: "Critical Traffic Congestion",
      description: "Major roadways at capacity. Emergency vehicle access compromised.",
      priority: "urgent",
      status: "active",
      timestamp: new Date(now.getTime() - 180000).toISOString(),
      location: "Downtown Core",
    })
  }

  if (metrics.aqi > 150) {
    alerts.push({
      id: "al3",
      title: "Hazardous Air Quality",
      description: `AQI at ${metrics.aqi}. Outdoor activities suspended.`,
      priority: "urgent",
      status: "active",
      timestamp: new Date(now.getTime() - 300000).toISOString(),
      location: "Industrial Zone, East Market",
    })
  }

  if (metrics.energyUsage > 85) {
    alerts.push({
      id: "al4",
      title: "Power Grid Overload Warning",
      description: "Grid capacity approaching maximum. Rolling blackouts possible.",
      priority: "high",
      status: "active",
      timestamp: new Date(now.getTime() - 600000).toISOString(),
      location: "Power Substation 1 & 2",
    })
  }

  if (metrics.drainageStress > 60) {
    alerts.push({
      id: "al5",
      title: "Drainage System Stress",
      description: "Storm drains at capacity in low-lying sectors.",
      priority: "high",
      status: "active",
      timestamp: new Date(now.getTime() - 240000).toISOString(),
      location: "Harbor Area, West Suburbs",
    })
  }

  // Always show some resolved alerts for realism
  alerts.push(
    {
      id: "al6",
      title: "Scheduled Maintenance Complete",
      description: "Water main repair on 5th Avenue completed successfully.",
      priority: "medium",
      status: "resolved",
      timestamp: new Date(now.getTime() - 3600000).toISOString(),
      location: "Downtown Core",
    },
    {
      id: "al7",
      title: "Minor Traffic Incident",
      description: "Two-vehicle collision cleared. Lanes reopened.",
      priority: "medium",
      status: "resolved",
      timestamp: new Date(now.getTime() - 7200000).toISOString(),
      location: "Tech Park Avenue",
    },
  )

  return alerts
}

// Sustainability data
export interface SustainabilityData {
  carbonEmissions: { current: number; target: number; unit: string }
  energyEfficiency: { current: number; withAI: number }
  waterConservation: { saved: number; total: number }
  renewableEnergy: { percentage: number; trend: number }
  wasteRecycling: { rate: number; trend: number }
  greenCoverage: { percentage: number }
  monthlyEmissions: { month: string; emissions: number; target: number }[]
  energyBreakdown: { source: string; value: number; fill: string }[]
}

export function getSustainabilityData(metrics: CityMetrics): SustainabilityData {
  return {
    carbonEmissions: { current: metrics.carbonFootprint, target: 800, unit: "tons/day" },
    energyEfficiency: { current: 100 - metrics.energyUsage, withAI: Math.min(100, 100 - metrics.energyUsage + 22) },
    waterConservation: { saved: Math.round((100 - metrics.waterUsage) * 2.8), total: 280 },
    renewableEnergy: { percentage: 38, trend: 2.4 },
    wasteRecycling: { rate: 67, trend: 1.8 },
    greenCoverage: { percentage: 34 },
    monthlyEmissions: [
      { month: "Jul", emissions: 1450, target: 800 },
      { month: "Aug", emissions: 1380, target: 800 },
      { month: "Sep", emissions: 1290, target: 800 },
      { month: "Oct", emissions: 1200, target: 800 },
      { month: "Nov", emissions: 1150, target: 800 },
      { month: "Dec", emissions: metrics.carbonFootprint, target: 800 },
    ],
    energyBreakdown: [
      { source: "Solar", value: 22, fill: "hsl(48 96% 53%)" },
      { source: "Wind", value: 16, fill: "hsl(190 90% 50%)" },
      { source: "Grid", value: 45, fill: "hsl(220 15% 40%)" },
      { source: "Backup", value: 17, fill: "hsl(25 95% 53%)" },
    ],
  }
}
