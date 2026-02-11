"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Settings,
  Bell,
  Monitor,
  Database,
  Shield,
  Globe,
  Cpu,
  ToggleLeft,
  ToggleRight,
  ChevronRight,
} from "lucide-react"

interface ToggleSettingProps {
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
}

function ToggleSetting({ label, description, enabled, onToggle }: ToggleSettingProps) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <h4 className="text-xs font-medium text-foreground">{label}</h4>
        <p className="text-[10px] text-muted-foreground mt-0.5">{description}</p>
      </div>
      <button type="button" onClick={onToggle} className="shrink-0">
        {enabled ? (
          <ToggleRight className="h-6 w-6 text-primary" />
        ) : (
          <ToggleLeft className="h-6 w-6 text-muted-foreground" />
        )}
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    liveUpdates: true,
    soundAlerts: false,
    criticalNotifications: true,
    emailDigest: true,
    darkMode: true,
    highContrast: false,
    animationEffects: true,
    compactView: false,
    autoSimulation: true,
    dataRetention: true,
    apiAccess: false,
    encryptedLogs: true,
  })

  const toggle = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))

  const sections = [
    {
      icon: Bell,
      title: "Notifications",
      description: "Configure alert and notification preferences",
      settings: [
        { key: "liveUpdates" as const, label: "Live Push Updates", description: "Receive real-time alerts for scenario changes" },
        { key: "soundAlerts" as const, label: "Sound Alerts", description: "Play audio cues for critical and urgent alerts" },
        { key: "criticalNotifications" as const, label: "Critical Notifications", description: "Always show critical alerts even in DND mode" },
        { key: "emailDigest" as const, label: "Daily Email Digest", description: "Receive summarized daily reports via email" },
      ],
    },
    {
      icon: Monitor,
      title: "Display & Interface",
      description: "Customize the visual appearance of the command center",
      settings: [
        { key: "darkMode" as const, label: "Dark Mode", description: "Use dark theme for the entire application" },
        { key: "highContrast" as const, label: "High Contrast", description: "Increase contrast for better readability" },
        { key: "animationEffects" as const, label: "Animation Effects", description: "Enable micro-interactions and smooth transitions" },
        { key: "compactView" as const, label: "Compact View", description: "Reduce spacing for higher data density" },
      ],
    },
    {
      icon: Cpu,
      title: "AI & Simulation Engine",
      description: "Control the AI prediction and simulation parameters",
      settings: [
        { key: "autoSimulation" as const, label: "Auto Simulation", description: "Automatically run predictive simulations every 5 minutes" },
        { key: "dataRetention" as const, label: "Historical Data Retention", description: "Store simulation results for trend analysis" },
      ],
    },
    {
      icon: Shield,
      title: "Security & Privacy",
      description: "Manage security settings and access controls",
      settings: [
        { key: "apiAccess" as const, label: "External API Access", description: "Allow third-party integrations via REST API" },
        { key: "encryptedLogs" as const, label: "Encrypted Audit Logs", description: "Encrypt all system logs for compliance" },
      ],
    },
  ]

  const systemInfo = [
    { label: "Platform Version", value: "CityTwin v3.2.1" },
    { label: "AI Engine", value: "Neural Predict v2.8" },
    { label: "Data Sources", value: "12 Active Feeds" },
    { label: "Last Calibration", value: "2 hours ago" },
    { label: "Uptime", value: "99.97%" },
    { label: "API Latency", value: "12ms avg" },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
          <Settings className="h-5 w-5 text-muted-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Settings</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Configure system preferences and integrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main Settings */}
        <div className="xl:col-span-2 space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="rounded-xl border border-border bg-card">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-secondary">
                  <section.icon className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-foreground">{section.title}</h3>
                  <p className="text-[10px] text-muted-foreground">{section.description}</p>
                </div>
              </div>
              <div className="divide-y divide-border px-4">
                {section.settings.map((s) => (
                  <ToggleSetting
                    key={s.key}
                    label={s.label}
                    description={s.description}
                    enabled={settings[s.key]}
                    onToggle={() => toggle(s.key)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* System Info Panel */}
        <div className="xl:col-span-1 space-y-6">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <Database className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-xs font-semibold text-foreground">System Information</h3>
            </div>
            <div className="divide-y divide-border">
              {systemInfo.map((item) => (
                <div key={item.label} className="flex items-center justify-between px-4 py-3">
                  <span className="text-[11px] text-muted-foreground">{item.label}</span>
                  <span className="text-[11px] font-mono font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-xs font-semibold text-foreground">Integrations</h3>
            </div>
            <div className="divide-y divide-border">
              {[
                { label: "IoT Sensor Network", status: "Connected", statusColor: "text-status-safe" },
                { label: "Weather API", status: "Connected", statusColor: "text-status-safe" },
                { label: "Traffic Management", status: "Connected", statusColor: "text-status-safe" },
                { label: "Emergency Services", status: "Standby", statusColor: "text-status-risk" },
                { label: "Public Alert System", status: "Ready", statusColor: "text-primary" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between px-4 py-3 hover:bg-secondary/20 transition-colors cursor-pointer group">
                  <span className="text-[11px] text-foreground">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-[10px] font-medium", item.statusColor)}>{item.status}</span>
                    <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
