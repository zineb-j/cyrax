export const alerts = [
  {
    id: 'ALT-2048',
    title: 'Unusual outbound traffic detected',
    source: 'NetWatch',
    severity: 'Critical',
    time: '2 min ago',
    initials: 'NW',
  },
  {
    id: 'ALT-2047',
    title: 'Multiple failed authentication attempts',
    source: 'NetWatch',
    severity: 'High',
    time: '14 min ago',
    initials: 'NW',
  },
  {
    id: 'ALT-2046',
    title: 'Suspicious file signature identified',
    source: 'ForgeLab',
    severity: 'Medium',
    time: '38 min ago',
    initials: 'FL',
  },
]

export const activities = [
  {
    title: 'Network scan completed',
    detail: 'NetWatch · Internal network',
    time: '5 min ago',
    status: 'Completed',
  },
  {
    title: 'Malware sample analyzed',
    detail: 'ForgeLab · sample_0294.bin',
    time: '21 min ago',
    status: 'Completed',
  },
  {
    title: 'Investigation updated',
    detail: 'INC-0081 · Suspicious activity',
    time: '46 min ago',
    status: 'In progress',
  },
]

export const dashboardMetrics = {
  totalAlerts: '248',
  alertsTrend: '12.8%',
  criticalThreats: '08',
  criticalTrend: '4.3%',
  activeInvestigations: '16',
  newInvestigations: '2 new',
  moduleHealth: '98.6',
}

export const moduleStatuses = [
  { name: 'NetWatch', description: 'Network monitoring', status: 'Operational' },
  { name: 'ForgeLab', description: 'Static malware analysis', status: 'Operational' },
  { name: 'AttackLab', description: 'Security testing lab', status: 'Operational' },
  { name: 'ForgeAI', description: 'AI-powered analytics', status: 'Operational' },
]
