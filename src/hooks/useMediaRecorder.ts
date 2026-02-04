'use client'

import { useRef, useCallback, useState } from 'react'

interface UseMediaRecorderOptions {
  videoElement?: HTMLVideoElement | null
  canvasElement?: HTMLCanvasElement | null
  mimeType?: string
  videoBitsPerSecond?: number
}

interface Recording {
  blob: Blob
  url: string
  timestamp: number
  duration: number
}

export function useMediaRecorder(options: UseMediaRecorderOptions = {}) {
  const {
    videoElement,
    canvasElement,
    mimeType = 'video/webm;codecs=vp9',
    videoBitsPerSecond = 5000000
  } = options
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null)
  const frameCountRef = useRef<number>(0)
  const recordingStartTimeRef = useRef<number>(0)
  
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [recordings, setRecordings] = useState<Recording[]>([])
  const [screenshots, setScreenshots] = useState<string[]>([])
  
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const getSupportedMimeType = (): string => {
    const types = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4',
      'video/quicktime'
    ]
    
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type
      }
    }
    
    return 'video/webm'
  }
  
  const startRecording = useCallback(() => {
    if (!videoElement) {
      console.error('No video element provided')
      return
    }
    
    try {
      // Create stream from canvas if available, otherwise from video
      let stream: MediaStream
      
      if (canvasElement) {
        const canvasStream = canvasElement.captureStream(30)
        stream = canvasStream
        
        // Add audio track from video if available
        if (videoElement.srcObject instanceof MediaStream) {
          const videoStream = videoElement.srcObject
          const audioTracks = videoStream.getAudioTracks()
          if (audioTracks.length > 0) {
            stream.addTrack(audioTracks[0])
          }
        }
      } else {
        stream = videoElement.srcObject as MediaStream
      }
      
      if (!stream) {
        console.error('No stream available for recording')
        return
      }
      
      streamRef.current = stream
      chunksRef.current = []
      frameCountRef.current = 0
      recordingStartTimeRef.current = Date.now()

      const supportedMimeType = getSupportedMimeType()
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: supportedMimeType,
        videoBitsPerSecond
      })

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: supportedMimeType })
        const url = URL.createObjectURL(blob)
        const recording: Recording = {
          blob,
          url,
          timestamp: Date.now(),
          duration: Math.floor((Date.now() - recordingStartTimeRef.current) / 1000)
        }

        setRecordings(prev => [recording, ...prev])
      }
      
      mediaRecorder.start(100) // Collect data every 100ms
      mediaRecorderRef.current = mediaRecorder
      
      // Start timer
      setRecordingTime(0)
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)
      
      setIsRecording(true)
    } catch (error) {
      console.error('Error starting recording:', error)
    }
  }, [videoElement, canvasElement, videoBitsPerSecond])
  
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current = null
    }
    
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current)
      recordingTimerRef.current = null
    }
    
    setIsRecording(false)
    setRecordingTime(0)
  }, [])
  
  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }, [isRecording, startRecording, stopRecording])
  
  const takeScreenshot = useCallback(() => {
    if (!canvasElement && !videoElement) {
      console.error('No canvas or video element available')
      return
    }

    // Always create a temporary canvas for screenshots to avoid modifying props
    const tempCanvas = document.createElement('canvas')
    const videoWidth = videoElement?.videoWidth || 640
    const videoHeight = videoElement?.videoHeight || 480
    tempCanvas.width = videoWidth
    tempCanvas.height = videoHeight

    const ctx = tempCanvas.getContext('2d')
    if (!ctx) return

    if (canvasElement) {
      ctx.drawImage(canvasElement, 0, 0, videoWidth, videoHeight)
    } else if (videoElement) {
      ctx.drawImage(videoElement, 0, 0)
    }

    // Convert to blob
    tempCanvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        setScreenshots(prev => [url, ...prev])

        // Auto-download the screenshot
        const link = document.createElement('a')
        link.href = url
        link.download = `screenshot_${Date.now()}.png`
        link.click()
      }
    }, 'image/png')
  }, [canvasElement, videoElement])
  
  const downloadRecording = useCallback((recording: Recording) => {
    const link = document.createElement('a')
    link.href = recording.url
    link.download = `recording_${recording.timestamp}.${recording.type === 'video/mp4' ? 'mp4' : 'webm'}`
    link.click()
  }, [])
  
  const deleteRecording = useCallback((timestamp: number) => {
    setRecordings(prev => {
      const recording = prev.find(r => r.timestamp === timestamp)
      if (recording) {
        URL.revokeObjectURL(recording.url)
      }
      return prev.filter(r => r.timestamp !== timestamp)
    })
  }, [])
  
  const deleteScreenshot = useCallback((url: string) => {
    URL.revokeObjectURL(url)
    setScreenshots(prev => prev.filter(s => s !== url))
  }, [])
  
  const clearAll = useCallback(() => {
    // Stop any ongoing recording
    if (isRecording) {
      stopRecording()
    }
    
    // Revoke all URLs
    recordings.forEach(r => URL.revokeObjectURL(r.url))
    screenshots.forEach(s => URL.revokeObjectURL(s))
    
    // Clear arrays
    setRecordings([])
    setScreenshots([])
    chunksRef.current = []
  }, [isRecording, recordings, screenshots, stopRecording])
  
  return {
    isRecording,
    recordingTime,
    formattedTime: formatTime(recordingTime),
    recordings,
    screenshots,
    startRecording,
    stopRecording,
    toggleRecording,
    takeScreenshot,
    downloadRecording,
    deleteRecording,
    deleteScreenshot,
    clearAll
  }
}
