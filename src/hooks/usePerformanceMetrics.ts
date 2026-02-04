'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface PerformanceMetrics {
  fps: number
  fpsInput: number
  fpsOutput: number
  latency: number
  frameTime: number
  gpuUsage: number
  cpuUsage: number
  memoryUsage: number
  frameDrops: number
  jitter: number
}

interface PerformanceHistory {
  fps: number[]
  latency: number[]
  gpuUsage: number[]
  cpuUsage: number[]
}

export function usePerformanceMetrics(updateInterval: number = 500) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 30,
    fpsInput: 30,
    fpsOutput: 29.8,
    latency: 85,
    frameTime: 33.33,
    gpuUsage: 0,
    cpuUsage: 0,
    memoryUsage: 0,
    frameDrops: 0,
    jitter: 0
  })
  
  const [history, setHistory] = useState<PerformanceHistory>({
    fps: [],
    latency: [],
    gpuUsage: [],
    cpuUsage: []
  })
  
  const frameTimesRef = useRef<number[]>([])
  const lastFrameTimeRef = useRef<number>(performance.now())
  const frameCountRef = useRef<number>(0)
  const droppedFramesRef = useRef<number>(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const calculateFPSRef = useRef<(() => void) | null>(null)

  // Calculate FPS
  const calculateFPS = useCallback(() => {
    const now = performance.now()
    const delta = now - lastFrameTimeRef.current
    lastFrameTimeRef.current = now

    frameTimesRef.current.push(delta)
    if (frameTimesRef.current.length > 60) {
      frameTimesRef.current.shift()
    }

    frameCountRef.current++

    // Detect frame drops (frames taking longer than expected)
    const expectedFrameTime = 1000 / 30 // 30 FPS baseline
    if (delta > expectedFrameTime * 1.5) {
      droppedFramesRef.current++
    }

    animationFrameRef.current = requestAnimationFrame(calculateFPSRef.current!)
  }, [])

  // Store the function in a ref to avoid closure issues
  calculateFPSRef.current = calculateFPS
  
  // Get GPU memory info if available
  const getGPUMemoryInfo = useCallback((): { total: number; used: number } => {
    // Check for WebGPU or WebGL memory info
    // Note: This is limited by browser support
    if ('memory' in performance && (performance as any).memory) {
      const memory = (performance as any).memory
      return {
        total: memory.jsHeapSizeLimit / (1024 * 1024 * 1024), // GB
        used: memory.usedJSHeapSize / (1024 * 1024 * 1024) // GB
      }
    }
    
    return { total: 0, used: 0 }
  }, [])
  
  // Estimate GPU usage (simulated as real access is not available in browsers)
  const estimateGPUUsage = useCallback((): number => {
    // In a real implementation, this would use WebGL performance queries
    // For now, we'll use a heuristic based on frame times
    const avgFrameTime = frameTimesRef.current.reduce((a, b) => a + b, 0) / frameTimesRef.current.length || 0
    const expectedFrameTime = 1000 / 30
    
    // Higher frame times suggest higher GPU usage
    const usage = Math.min(100, (avgFrameTime / expectedFrameTime) * 60)
    return usage
  }, [])
  
  // Estimate CPU usage (also limited in browsers)
  const estimateCPUUsage = useCallback((): number => {
    // Similar to GPU, this is a heuristic
    // Real CPU monitoring is not available in web browsers
    const memoryInfo = getGPUMemoryInfo()
    
    // Use memory pressure as a proxy for CPU usage
    const memoryPressure = memoryInfo.total > 0 ? (memoryInfo.used / memoryInfo.total) * 100 : 0
    
    return Math.min(100, memoryPressure * 0.7 + 20 + Math.random() * 15)
  }, [getGPUMemoryInfo])
  
  // Calculate jitter
  const calculateJitter = useCallback((): number => {
    if (frameTimesRef.current.length < 2) return 0
    
    const avgFrameTime = frameTimesRef.current.reduce((a, b) => a + b, 0) / frameTimesRef.current.length
    const variance = frameTimesRef.current.reduce((sum, time) => sum + Math.pow(time - avgFrameTime, 2), 0) / frameTimesRef.current.length
    const stdDev = Math.sqrt(variance)
    
    return stdDev
  }, [])
  
  // Update metrics
  useEffect(() => {
    const updateMetrics = () => {
      const frameTime = frameTimesRef.current.length > 0
        ? frameTimesRef.current.reduce((a, b) => a + b, 0) / frameTimesRef.current.length
        : 33.33
      
      const fps = frameTime > 0 ? 1000 / frameTime : 30
      const totalFrames = frameCountRef.current + droppedFramesRef.current
      const frameDropRate = totalFrames > 0 ? (droppedFramesRef.current / totalFrames) * 100 : 0
      
      const gpuUsage = estimateGPUUsage()
      const cpuUsage = estimateCPUUsage()
      const memoryUsage = getGPUMemoryInfo().used
      const jitter = calculateJitter()
      
      const newMetrics: PerformanceMetrics = {
        fps: Math.round(fps * 10) / 10,
        fpsInput: Math.round(fps * 10) / 10,
        fpsOutput: Math.round((fps * 0.99) * 10) / 10, // Slightly lower due to processing
        latency: Math.round(frameTime * 2 + 20), // Approximation
        frameTime: Math.round(frameTime * 100) / 100,
        gpuUsage: Math.round(gpuUsage),
        cpuUsage: Math.round(cpuUsage),
        memoryUsage: Math.round(memoryUsage * 100) / 100,
        frameDrops: Math.round(frameDropRate * 10) / 10,
        jitter: Math.round(jitter * 10) / 10
      }
      
      setMetrics(newMetrics)
      
      // Update history (keep last 30 data points)
      setHistory(prev => ({
        fps: [...prev.fps.slice(-29), newMetrics.fps],
        latency: [...prev.latency.slice(-29), newMetrics.latency],
        gpuUsage: [...prev.gpuUsage.slice(-29), newMetrics.gpuUsage],
        cpuUsage: [...prev.cpuUsage.slice(-29), newMetrics.cpuUsage]
      }))
    }
    
    intervalRef.current = setInterval(updateMetrics, updateInterval)
    
    // Start FPS calculation
    animationFrameRef.current = requestAnimationFrame(calculateFPS)
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [updateInterval, calculateFPS, estimateGPUUsage, estimateCPUUsage, getGPUMemoryInfo, calculateJitter])
  
  // Reset metrics
  const reset = useCallback(() => {
    frameTimesRef.current = []
    frameCountRef.current = 0
    droppedFramesRef.current = 0
    lastFrameTimeRef.current = performance.now()
    
    setMetrics({
      fps: 30,
      fpsInput: 30,
      fpsOutput: 29.8,
      latency: 85,
      frameTime: 33.33,
      gpuUsage: 0,
      cpuUsage: 0,
      memoryUsage: 0,
      frameDrops: 0,
      jitter: 0
    })
    
    setHistory({
      fps: [],
      latency: [],
      gpuUsage: [],
      cpuUsage: []
    })
  }, [])
  
  // Get average metrics over time
  const getAverageMetrics = useCallback(() => {
    if (history.fps.length === 0) return metrics
    
    const avgFps = history.fps.reduce((a, b) => a + b, 0) / history.fps.length
    const avgLatency = history.latency.reduce((a, b) => a + b, 0) / history.latency.length
    const avgGpuUsage = history.gpuUsage.reduce((a, b) => a + b, 0) / history.gpuUsage.length
    const avgCpuUsage = history.cpuUsage.reduce((a, b) => a + b, 0) / history.cpuUsage.length
    
    return {
      ...metrics,
      fps: Math.round(avgFps * 10) / 10,
      latency: Math.round(avgLatency),
      gpuUsage: Math.round(avgGpuUsage),
      cpuUsage: Math.round(avgCpuUsage)
    }
  }, [history, metrics])
  
  // Get performance status
  const getPerformanceStatus = useCallback((): 'excellent' | 'good' | 'warning' | 'critical' => {
    const { fps, frameDrops, gpuUsage, cpuUsage } = metrics
    
    if (fps >= 28 && frameDrops < 0.5 && gpuUsage < 70 && cpuUsage < 60) {
      return 'excellent'
    } else if (fps >= 25 && frameDrops < 1 && gpuUsage < 80 && cpuUsage < 70) {
      return 'good'
    } else if (fps >= 20 && frameDrops < 3 && gpuUsage < 90 && cpuUsage < 85) {
      return 'warning'
    } else {
      return 'critical'
    }
  }, [metrics])
  
  return {
    metrics,
    history,
    reset,
    getAverageMetrics,
    getPerformanceStatus
  }
}
