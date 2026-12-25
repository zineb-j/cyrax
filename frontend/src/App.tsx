import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Cpu,
  FileSearch,
  Filter,
  Gauge,
  LayoutDashboard,
  Menu,
  Moon,
  Network,
  Search,
  Settings2,
  Shield,
  ShieldCheck,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Sun,
  TerminalSquare,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  alerts,
  activities,
  dashboardMetrics,
  moduleStatuses,
} from './data/dashboardMockData'
import './App.css'

type NavItem = {
  label: string
  icon: typeof LayoutDashboard
}

const primaryNavigation: NavItem[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Alerts Center', icon: Bell },
  { label: 'Investigations', icon: FileSearch },
]

const moduleNavigation: NavItem[] = [
  { label: 'NetWatch', icon: Network },
  { label: 'ForgeLab', icon: Shield },
  { label: 'AttackLab', icon: TerminalSquare },
  { label: 'ForgeAI', icon: Sparkles },
]

function App() {
  const [activeItem, setActiveItem] = useState('Overview')
  const [apiStatus, setApiStatus] = useState<
  'checking' | 'connected' | 'disconnected'
>('checking')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return localStorage.getItem('cyrax-theme') === 'light' ? 'light' : 'dark'
  })


useEffect(() => {
  localStorage.setItem('cyrax-theme', theme)
}, [theme])

useEffect(() => {
  const checkApi = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8001/health')

      if (!response.ok) {
        throw new Error('API health check failed')
      }

      const data = await response.json()
      setApiStatus(data.status === 'healthy' ? 'connected' : 'disconnected')
    } catch {
      setApiStatus('disconnected')
    }
  }

  checkApi()
}, [])

 const navigationButton = (item: NavItem) => {
  const Icon = item.icon
  const isAvailable = item.label === 'Overview'

  return (
    <button
      className={`nav-item ${activeItem === item.label ? 'active' : ''}`}
      key={item.label}
      onClick={() => {
        if (!isAvailable) return
        setActiveItem(item.label)
        setMobileNavOpen(false)
      }}
      type="button"
      disabled={!isAvailable}
      title={
        isAvailable
          ? 'Overview'
          : `${item.label} is not available in this demo`
      }
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{item.label}</span>
    </button>
  )
}

  return (
    <div className="app-shell" data-theme={theme}>
      {mobileNavOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}
      <aside className={`sidebar ${mobileNavOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <img src="/cyrax-transparent-logo.png" alt="CYRAX logo" />
          </div>
          <div className="brand-copy">
            <span className="brand-name">CYRAX</span>
            <span className="brand-caption">SECURITY PLATFORM</span>
          </div>
          <button className="icon-button sidebar-close" onClick={() => setMobileNavOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">R</div>
          <div className="workspace-copy"><strong>Research workspace</strong><span>Personal environment</span></div>
          <ChevronDown size={15} />
        </div>

        <div className="nav-section">
          <span className="nav-heading">WORKSPACE</span>
          {primaryNavigation.map(navigationButton)}
        </div>

        <div className="nav-section module-section">
          <span className="nav-heading">SECURITY MODULES</span>
          {moduleNavigation.map(navigationButton)}
        </div>

        <div className="sidebar-bottom">

<div className="system-card">
  <div className="system-card-top">API CONNECTION</div>
  <strong>
    {apiStatus === 'checking'
      ? 'Checking API...'
      : apiStatus === 'connected'
        ? 'Backend connected'
        : 'Backend disconnected'}
  </strong>
  <span>
    {apiStatus === 'connected'
      ? 'FastAPI health check passed'
      : apiStatus === 'checking'
        ? 'Connecting to FastAPI'
        : 'Cannot reach FastAPI'}
  </span>
</div>

          <button
  className="nav-item"
  type="button"
  disabled
  title="Settings are not available in this demo"
>
  <Settings2 size={18} />
  <span>Settings</span>
</button>

<button
  className="nav-item"
  type="button"
  disabled
  title="Help & support is not available in this demo"
>
  <CircleHelp size={18} />
  <span>Help & support</span>
</button>
          <div className="profile">
            <div className="profile-avatar">MR</div>
            <div className="profile-copy"><strong>My workspace</strong><span>Researcher</span></div>
           <button
  className="icon-button"
  aria-label="Profile options unavailable in demo"
  title="Profile options are not available in this demo"
  disabled
>
  <ChevronDown size={16} />
</button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu size={20} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{activeItem}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="global-search">
              <Search size={16} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sample alerts..." />
            </label>
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
           <button
  className="icon-button notification-button"
  aria-label="Notifications unavailable in demo"
  title="Notifications are not available in this demo"
  disabled
>
  <Bell size={18} />
  <i />
</button>
            <div className="topbar-divider" />
            <button
  className="help-button"
  disabled
  title="Help center is not available in this demo"
>
  <CircleHelp size={17} />
  <span>Help center</span>
</button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> SECURITY OVERVIEW</div>
              <h1>Command Center</h1>
              <p className="page-subtitle">Your security operations, all in one place.</p>
            </div>
            <div className="welcome-actions">
              <button className="button button-secondary" disabled title="Customization is not available in this demo">
  <SlidersHorizontal size={16} /> Customize
</button>
<button className="button button-primary" disabled title="Investigation creation is not available in this demo">
  <span className="button-plus">+</span> New investigation
</button>
            </div>
          </section>

          <section className="status-banner">
            <div className="status-icon"><ShieldCheck size={20} /></div>
            <div className="status-message"><strong>Demo environment — sample data</strong><span>Illustrative dashboard data. DEMO MODE is not connected.</span></div>
            <div className="status-live"><span className="live-dot" /> DEMO MODE</div>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div><h2>Security at a glance <span className="demo-label">DEMO DATA</span></h2><p>Illustrative metrics — not live security data</p></div>
              <button
                className="period-select"
                disabled
                title="Time-period selection is not available in this demo"
              >
                Last 24 hours <ChevronDown size={14} />
              </button>
            </div>
            <div className="metrics-grid">
              <article className="metric-card">
                <div className="metric-top"><span className="metric-label">TOTAL ALERTS</span><span className="metric-icon blue"><Bell size={17} /></span></div>
                <div className="metric-value">{dashboardMetrics.totalAlerts}</div>
                <div className="metric-foot"><span className="trend trend-up"><ArrowUpRight size={14} /> {dashboardMetrics.alertsTrend}</span><span>Sample trend</span></div>
                <div className="sparkline spark-blue"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className="metric-card">
                <div className="metric-top"><span className="metric-label">CRITICAL THREATS</span><span className="metric-icon red"><ShieldAlert size={17} /></span></div>
                <div className="metric-value">{dashboardMetrics.criticalThreats}</div>
                <div className="metric-foot"><span className="trend trend-down"><ArrowDownRight size={14} /> {dashboardMetrics.criticalTrend}</span><span>Sample trend</span></div>
                <div className="sparkline spark-red"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className="metric-card">
                <div className="metric-top"><span className="metric-label">ACTIVE INVESTIGATIONS</span><span className="metric-icon cyan"><FileSearch size={17} /></span></div>
                <div className="metric-value">{dashboardMetrics.activeInvestigations}</div>
                <div className="metric-foot"><span className="trend trend-up"><ArrowUpRight size={14} /> {dashboardMetrics.newInvestigations}</span><span>Sample comparison</span></div>
                <div className="sparkline spark-cyan"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className="metric-card">
                <div className="metric-top"><span className="metric-label">MODULE HEALTH</span><span className="metric-icon green"><Gauge size={17} /></span></div>
                <div className="metric-value">{dashboardMetrics.moduleHealth}<span className="metric-unit">%</span></div>
                <div className="metric-foot"><span className="trend trend-good"><Activity size={14} /> Stable</span><span>across 4 demo modules</span></div>
                <div className="health-track"><span /></div>
              </article>
            </div>
          </section>

          <section className="content-grid">
            <article className="panel alerts-panel">
              <div className="panel-heading">
                <div><div className="panel-title-row"><h2>Recent alerts</h2><span className="count-pill">DEMO</span></div><p>Example security events for demonstration</p></div>
                <button
  className="text-link"
  disabled
  title="Alerts Center is not available in this demo"
>
  View all <ChevronRight size={15} />
</button>
              </div>
              <div className="alert-list">
                {alerts.filter((alert) => `${alert.title} ${alert.source} ${alert.severity}`.toLowerCase().includes(query.toLowerCase())).map((alert) => (
                  <div className="alert-row" key={alert.id}>
                    <div className={`alert-symbol ${alert.source === 'NetWatch' ? 'alert-symbol-network' : 'alert-symbol-file'}`}>{alert.source === 'NetWatch' ? <Network size={17} /> : <Shield size={17} />}</div>
                    <div className="alert-main"><strong>{alert.title}</strong><span>{alert.id} <b>·</b> {alert.source}</span></div>
                    <span className={`severity severity-${alert.severity.toLowerCase()}`}>{alert.severity}</span>
                    <span className="alert-time"><Clock3 size={13} />{alert.time}</span>
                  <button
  className="row-more"
  aria-label={`Details for ${alert.id} are unavailable in demo`}
  title="Alert details are not available in this demo"
  disabled
>
  <ChevronRight size={17} />
</button>
</div>
                ))}
                {alerts.filter((alert) => `${alert.title} ${alert.source} ${alert.severity}`.toLowerCase().includes(query.toLowerCase())).length === 0 && <div className="empty-state">No alerts match your search.</div>}
              </div>
            <button
  className="panel-footer-link"
  disabled
  title="Alerts Center is not available in this demo"
>
  Explore alerts center <ChevronRight size={15} />
</button>
</article>

            <article className="panel modules-panel">
              <div className="panel-heading">
                <div><h2>Module status</h2><p>Illustrative module statuses — not live health checks</p></div>
                <button
  className="icon-button subtle-icon"
  aria-label="Module options unavailable in demo"
  title="Module options are not available in this demo"
  disabled
>
  <Filter size={17} />
</button>
</div>
              <div className="module-list">
  {moduleStatuses.map((module) => (
                <div className="module-row" key={module.name}>
  <span className={`module-icon ${
    module.name === 'NetWatch' ? 'module-net' :
    module.name === 'ForgeLab' ? 'module-forge' :
    module.name === 'AttackLab' ? 'module-attack' : 'module-ai'
  }`}>
    {module.name === 'NetWatch' ? <Network size={17} /> :
     module.name === 'ForgeLab' ? <Shield size={17} /> :
     module.name === 'AttackLab' ? <TerminalSquare size={17} /> :
     <Cpu size={17} />}
  </span>
  <div className="module-copy">
    <strong>{module.name}</strong>
    <span>{module.description}</span>
  </div>
  <span className="module-health"><i /> {module.status}</span>
</div>
  ))}
              </div>
              <button
                className="panel-footer-link"
                disabled
                title="Module details are not available in this demo"
              >
                View module details <ChevronRight size={15} />
              </button>
            </article>
          </section>

          <section className="panel activity-panel">
            <div className="panel-heading">
              <div><h2>Recent activity</h2><p>Illustrative activity — sample events, not real operations.</p></div>
              <button
                className="text-link"
                disabled
                title="Activity history is not available in this demo"
              >
                Activity history <ChevronRight size={15} />
              </button>
            </div>
            <div className="activity-table">
              <div className="activity-table-head"><span>ACTIVITY</span><span>WORKSPACE</span><span>TIME</span><span>STATUS</span></div>
              {activities.map((activity) => (
                <div className="activity-table-row" key={activity.title}>
                  <div className="activity-name"><span className="activity-dot" /><strong>{activity.title}</strong></div>
                  <span className="activity-detail">{activity.detail}</span>
                  <span className="activity-time">{activity.time}</span>
                  <span className={`activity-status ${activity.status === 'Completed' ? 'completed' : 'in-progress'}`}>{activity.status}</span>
                </div>
              ))}
            </div>
          </section>

          <footer className="page-footer"><span>CYRAX <b>·</b> Understand. Analyze. Detect.</span><span><span className="footer-dot" /> Sample status — not connected</span><span>Version 0.1.0</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App


