'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface PerformanceHistory {
  fps: number[]
  latency: number[]
  gpuUsage: number[]
  cpuUsage: number[]
}

const MAX_HISTORY_POINTS = 60 // Keep last 60 data points

export function usePerformanceHistory(updateInterval: number = 500) {
  const [history, setHistory] = useState<PerformanceHistory>({
    fps: [],
    latency: [],
    gpuUsage: [],
    cpuUsage: []
  })
  
  const [currentMetrics, setCurrentMetrics] = useState({
    fps: 30,
    latency: 85,
    gpuUsage: 50,
    cpuUsage: 35
  })
  
  const updateIntervalRef = useRef<NodeJS.Timeout | null>(null)
  
  // Add new data point
  const addDataPoint = useCallback((metrics: typeof currentMetrics) => {
    setHistory(prev => ({
      fps: [...prev.fps.slice(-MAX_HISTORY_POINTS + 1), metrics.fps].slice(-MAX_HISTORY_POINTS),
      latency: [...prev.latency.slice(-MAX_HISTORY_POINTS + 1), metrics.latency].slice(-MAX_HISTORY_POINTS),
      gpuUsage: [...prev.gpuUsage.slice(-MAX_HISTORY_POINTS + 1), metrics.gpuUsage].slice(-MAX_HISTORY_POINTS),
      cpuUsage: [...prev.cpuUsage.slice(-MAX_HISTORY_POINTS + 1), metrics.cpuUsage].slice(-MAX_HISTORY_POINTS),
    }))
  }, [])
  
  // Update current metrics
  const updateMetrics = useCallback((metrics: Partial<typeof currentMetrics>) => {
    setCurrentMetrics(prev => ({ ...prev, ...metrics }))
  }, [])
  
  // Start monitoring
  const startMonitoring = useCallback(() => {
    if (updateIntervalRef.current) return

    updateIntervalRef.current = setInterval(() => {
      // Simulate real-time metrics with some variation
      const newMetrics = {
        fps: Math.min(60, Math.max(15, currentMetrics.fps + (Math.random() - 0.5) * 5)),
        latency: Math.max(20, Math.min(200, currentMetrics.latency + (Math.random() - 0.5) * 20)),
        gpuUsage: Math.min(100, Math.max(10, currentMetrics.gpuUsage + (Math.random() - 0.5) * 15)),
        cpuUsage: Math.min(100, Math.max(5, currentMetrics.cpuUsage + (Math.random() - 0.5) * 10))
      }

      setCurrentMetrics(newMetrics)
      addDataPoint(newMetrics)
    }, updateInterval)
  }, [updateInterval, addDataPoint, currentMetrics])
  
  // Stop monitoring
  const stopMonitoring = useCallback(() => {
    if (updateIntervalRef.current) {
      clearInterval(updateIntervalRef.current)
      updateIntervalRef.current = null
    }
  }, [])
  
  // Reset history
  const resetHistory = useCallback(() => {
    setHistory({
      fps: [],
      latency: [],
      gpuUsage: [],
      cpuUsage: []
    })
    setCurrentMetrics({
      fps: 30,
      latency: 85,
      gpuUsage: 50,
      cpuUsage: 35
    })
  }, [])
  
  // Get averages
  const getAverages = useCallback(() => {
    const avg = (arr: number[]) => {
      if (arr.length === 0) return 0
      return arr.reduce((a, b) => a + b, 0) / arr.length
    }
    
    return {
      avgFPS: avg(history.fps),
      avgLatency: avg(history.latency),
      avgGPU: avg(history.gpuUsage),
      avgCPU: avg(history.cpuUsage)
    }
  }, [history])
  
  // Auto-start monitoring when mounted
  useEffect(() => {
    startMonitoring()
    
    return () => {
      stopMonitoring()
    }
  }, [startMonitoring, stopMonitoring])
  
  return {
    history,
    currentMetrics,
    addDataPoint,
    updateMetrics,
    startMonitoring,
    stopMonitoring,
    resetHistory,
    getAverages
  }
}
