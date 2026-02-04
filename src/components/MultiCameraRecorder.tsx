'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Camera,
  Video,
  Circle,
  Square,
  Square as SquareStop,
  Download,
  Trash2,
  Layers,
  Clock,
  HardDrive
} from 'lucide-react'

interface CameraSource {
  deviceId: string
  name: string
  stream?: MediaStream
  isRecording: boolean
  recordedDuration: number
  thumbnail?: string
}

interface MultiCameraRecorderProps {
  availableCameras: MediaDeviceInfo[]
  onRecordingComplete?: (recordings: any[]) => void
}

export function MultiCameraRecorder({ availableCameras, onRecordingComplete }: MultiCameraRecorderProps) {
  const [cameras, setCameras] = useState<CameraSource[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [layout, setLayout] = useState<'grid' | 'horizontal' | 'vertical'>('grid')
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null)
  const [recordingDuration, setRecordingDuration] = useState(0)
  const [recordings, setRecordings] = useState<any[]>([])
  const [outputResolution, setOutputResolution] = useState('1080p')
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Update cameras and selected camera when availableCameras changes
  useEffect(() => {
    const sources: CameraSource[] = availableCameras.map(camera => ({
      deviceId: camera.deviceId,
      name: camera.label || `Caméra ${camera.deviceId}`,
      isRecording: false,
      recordedDuration: 0
    }))
    setCameras(sources)

    if (sources.length > 0) {
      setSelectedCameraId(sources[0].deviceId)
    }
  }, [availableCameras])
  
  // Recording timer
  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingDuration(prev => prev + 1)
      }, 1000)
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
      }
    }
    
    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current)
      }
    }
  }, [isRecording])
  
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const startCamera = async (deviceId: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId,
          width: 1920,
          height: 1080,
          frameRate: { ideal: 30 }
        }
      })
      
      setCameras(prev => prev.map(cam => 
        cam.deviceId === deviceId 
          ? { ...cam, stream }
          : cam
      ))
    } catch (error) {
      console.error('Error starting camera:', error)
      alert(`Erreur: Impossible d'accéder à la caméra ${deviceId}`)
    }
  }
  
  const stopCamera = (deviceId: string) => {
    setCameras(prev => prev.map(cam => 
      cam.deviceId === deviceId && cam.stream
        ? { ...cam, stream: undefined }
        : cam
    ))
    setSelectedCameraId(null)
  }
  
  const startRecording = async (deviceId: string) => {
    if (isRecording) return
    
    const camera = cameras.find(c => c.deviceId === deviceId)
    if (!camera || !camera.stream) {
      alert('La caméra doit être active pour l\'enregistrement')
      return
    }
    
    try {
      const mediaRecorder = new MediaRecorder(camera.stream, {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: 8000000
      })
      
      const chunks: Blob[] = []
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data)
        }
      }
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' })
        const url = URL.createObjectURL(blob)
        const recording = {
          deviceId,
          url,
          blob,
          duration: recordingDuration,
          timestamp: Date.now(),
          resolution: outputResolution
        }
        
        setRecordings(prev => [...prev, recording])
        setCameras(prev => prev.map(cam => 
          cam.deviceId === deviceId
            ? { ...cam, recordedDuration: recordingDuration }
            : cam
        ))
        
        setRecordingDuration(0)
        setIsRecording(false)
      }
      
      mediaRecorder.start()
      setIsRecording(true)
      
      setCameras(prev => prev.map(cam => 
        cam.deviceId === deviceId
          ? { ...cam, isRecording: true }
          : cam
      ))
      
    } catch (error) {
      console.error('Error starting recording:', error)
      alert('Erreur lors du démarrage de l\'enregistrement')
    }
  }
  
  const stopRecording = (deviceId: string) => {
    const camera = cameras.find(c => c.deviceId === deviceId)
    if (camera?.isRecording) {
      setCameras(prev => prev.map(cam => 
        cam.deviceId === deviceId
          ? { ...cam, isRecording: false }
          : cam
      ))
      setIsRecording(false)
    }
  }
  
  const toggleAllRecording = () => {
    if (isRecording) {
      // Stop all recordings
      cameras.forEach(cam => {
        if (cam.isRecording) {
          stopRecording(cam.deviceId)
        }
      })
    } else {
      // Start recording all active cameras
      cameras.filter(cam => cam.stream && cam.deviceId === selectedCameraId).forEach(cam => {
        startRecording(cam.deviceId)
      })
    }
  }
  
  const downloadRecording = (recording: any) => {
    const link = document.createElement('a')
    link.href = recording.url
    link.download = `recording_${recording.deviceId}_${formatDate(recording.timestamp)}.webm`
    link.click()
  }
  
  const deleteRecording = (recording: any) => {
    URL.revokeObjectURL(recording.url)
    setRecordings(prev => prev.filter(r => r.url !== recording.url))
  }
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toISOString().slice(0, 19).replace('T', ' ')
  }
  
  const activeCameraCount = cameras.filter(c => c.stream).length
  const recordingCameraCount = cameras.filter(c => c.isRecording).length
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Layers className="w-5 h-5" />
          Enregistrement Multi-Caméra
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Layout Selection */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium">Layout d'affichage</label>
            <div className="flex gap-2">
              {['grid', 'horizontal', 'vertical'].map(l => (
                <Button
                  key={l}
                  variant={layout === l ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLayout(l as any)}
                >
                  {l === 'grid' ? '📐 Grille' : l === 'horizontal' ? '↔️ Horizontal' : '↕️ Vertical'}
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Camera Grid */}
        <div className={`grid gap-4 ${layout === 'grid' ? 'grid-cols-2' : layout === 'horizontal' ? 'grid-cols-4' : 'grid-cols-1'}`}>
          {cameras.map((camera, index) => (
            <div
              key={camera.deviceId}
              className={`
                relative bg-muted/30 rounded-lg overflow-hidden
                ${layout === 'grid' ? 'aspect-video' : 'aspect-video'}
                ${camera.stream ? 'border-2 border-primary' : 'border-2 border-border'}
              `}
            >
              {/* Camera Preview */}
              {camera.stream ? (
                <video
                  ref={ref => {
                    if (ref && camera.stream) {
                      ref.srcObject = camera.stream
                      ref.play().catch(console.error)
                    }
                  }}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <Camera className="w-12 h-12 text-muted-foreground" />
                </div>
              )}
              
              {/* Recording Indicator */}
              {camera.isRecording && (
                <div className="absolute top-2 right-2">
                  <div className="flex items-center gap-2 bg-red-500 px-2 py-1 rounded-full">
                    <Circle className="w-3 h-3 fill-white animate-pulse" />
                    <span className="text-white text-xs font-medium">
                      {formatDuration(camera.recordedDuration)}
                    </span>
                  </div>
                </div>
              )}
              
              {/* Camera Name and Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm p-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-medium truncate max-w-[150px]">
                    {camera.name}
                  </span>
                  {camera.stream && (
                    <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                      Actif
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {camera.stream ? (
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-white/10 hover:bg-white/20"
                      onClick={() => stopCamera(camera.deviceId)}
                    >
                      <SquareStop className="w-3 h-3" />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-white/10 hover:bg-white/20"
                      onClick={() => startCamera(camera.deviceId)}
                    >
                      <Video className="w-3 h-3" />
                    </Button>
                  )}

                  {!camera.isRecording && camera.stream && (
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-white/10 hover:bg-white/20"
                      onClick={() => startRecording(camera.deviceId)}
                    >
                      <Circle className="w-3 h-3" />
                    </Button>
                  )}
                  
                  {camera.isRecording && (
                    <Button
                      variant="destructive"
                      size="icon"
                      className="h-7 w-7 bg-red-500/20 hover:bg-red-500/30"
                      onClick={() => stopRecording(camera.deviceId)}
                    >
                      <SquareStop className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <Separator />
        
        {/* Recording Status */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">Caméras actives</div>
            <div className="text-2xl font-bold">{activeCameraCount}</div>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">Enregistrement</div>
            <div className="text-2xl font-bold">{recordingCameraCount}</div>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1">Durée totale</div>
            <div className="text-2xl font-bold">{formatDuration(recordingDuration)}</div>
          </div>
        </div>
        
        <Separator />
        
        {/* Global Controls */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Résolution de sortie</label>
            <Select value={outputResolution} onValueChange={(value: any) => setOutputResolution(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                <SelectItem value="720p">720p (HD)</SelectItem>
                <SelectItem value="480p">480p (SD)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Separator />
        
        <div className="flex gap-4">
          <Button
            variant={isRecording ? 'destructive' : 'default'}
            size="lg"
            className="flex-1"
            onClick={toggleAllRecording}
          >
            {isRecording ? (
              <>
                <SquareStop className="w-5 h-5 mr-2" />
                Arrêter tout
              </>
            ) : (
              <>
                <Circle className="w-5 h-5 mr-2" />
                Enregistrer tout
              </>
            )}
          </Button>
        </div>
        
        {recordings.length > 0 && (
          <>
            <Separator />
            
            {/* Recordings List */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Enregistrements ({recordings.length})</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setRecordings([])}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Tout supprimer
                </Button>
              </div>
              
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {recordings.map((recording, index) => {
                  const camera = cameras.find(c => c.deviceId === recording.deviceId)
                  return (
                    <div
                      key={recording.url}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-medium text-sm">{camera?.name || `Caméra ${index + 1}`}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(recording.timestamp)} • {formatDuration(recording.duration)} • {recording.resolution}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => downloadRecording(recording)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => deleteRecording(recording)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}
        
        {recordings.length === 0 && (
          <div className="text-center p-8 bg-muted/30 rounded-lg">
            <Video className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              Aucun enregistrement. Activez les caméras et lancez l'enregistrement.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
