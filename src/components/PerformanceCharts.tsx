'use client'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface PerformanceChartsProps {
  fpsHistory: number[]
  latencyHistory: number[]
  gpuHistory: number[]
  cpuHistory: number[]
  maxDataPoints?: number
}

export function PerformanceCharts({
  fpsHistory,
  latencyHistory,
  gpuHistory,
  cpuHistory,
  maxDataPoints = 30
}: PerformanceChartsProps) {
  // Keep only the last N data points
  const fpsData = fpsHistory.slice(-maxDataPoints)
  const latencyData = latencyHistory.slice(-maxDataPoints)
  const gpuData = gpuHistory.slice(-maxDataPoints)
  const cpuData = cpuHistory.slice(-maxDataPoints)
  
  // Prepare data for Recharts
  const chartData = fpsData.map((fps, i) => ({
    time: i,
    fps,
    latency: latencyData[i] || 0,
    gpu: gpuData[i] || 0,
    cpu: cpuData[i] || 0
  }))
  
  const avgFPS = fpsData.length > 0 ? fpsData.reduce((a, b) => a + b, 0) / fpsData.length : 0
  const avgLatency = latencyData.length > 0 ? latencyData.reduce((a, b) => a + b, 0) / latencyData.length : 0
  const avgGPU = gpuData.length > 0 ? gpuData.reduce((a, b) => a + b, 0) / gpuData.length : 0
  const avgCPU = cpuData.length > 0 ? cpuData.reduce((a, b) => a + b, 0) / cpuData.length : 0
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* FPS Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center justify-between">
            <span>📊 FPS en Temps Réel</span>
            <span className="text-sm font-normal text-muted-foreground">
              Moyenne: {avgFPS.toFixed(1)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="fpsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  type="number" 
                  scale="to" 
                  domain={[0, 'dataMax - 1']}
                  tick={false}
                />
                <YAxis 
                  domain={[0, 60]} 
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b',
                    border: '1px solid #10b981',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    padding: '8px 12px',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) => [`${value.toFixed(1)} FPS`]}
                  labelStyle={{ color: '#f8fafc', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="fps" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#fpsGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      
      {/* Latency Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center justify-between">
            <span>⚡ Latence (ms)</span>
            <span className="text-sm font-normal text-muted-foreground">
              Moyenne: {avgLatency.toFixed(0)}ms
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  type="number" 
                  scale="to" 
                  domain={[0, 'dataMax - 1']}
                  tick={false}
                />
                <YAxis 
                  domain={[0, 200]} 
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b',
                    border: '1px solid #f59e0b',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    padding: '8px 12px',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) => [`${value.toFixed(0)} ms`]}
                />
                <Line 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      
      {/* GPU Usage Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center justify-between">
            <span>🎮 Utilisation GPU</span>
            <span className="text-sm font-normal text-muted-foreground">
              Moyenne: {avgGPU.toFixed(0)}%
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gpuGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  type="number" 
                  scale="to" 
                  domain={[0, 'dataMax - 1']}
                  tick={false}
                />
                <YAxis 
                  domain={[0, 100]} 
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b',
                    border: '1px solid #8b5cf6',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    padding: '8px 12px',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) => [`${value.toFixed(0)}%`]}
                />
                <Area 
                  type="monotone" 
                  dataKey="gpu" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#gpuGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      
      {/* CPU Usage Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center justify-between">
            <span>💻 Utilisation CPU</span>
            <span className="text-sm font-normal text-muted-foreground">
              Moyenne: {avgCPU.toFixed(0)}%
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  type="number" 
                  scale="to" 
                  domain={[0, 'dataMax - 1']}
                  tick={false}
                />
                <YAxis 
                  domain={[0, 100]} 
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#6b7280' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b',
                    border: '1px solid #ec4899',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    padding: '8px 12px',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) => [`${value.toFixed(0)}%`]}
                />
                <Bar 
                  dataKey="cpu" 
                  fill="#ec4899" 
                  radius={[2, 2, 2, 2]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
