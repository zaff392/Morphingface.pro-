'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import { useMediaPipeFaceMesh } from '@/hooks/useMediaPipeFaceMesh'
import { useMediaRecorder } from '@/hooks/useMediaRecorder'
import { usePerformanceMetrics } from '@/hooks/usePerformanceMetrics'
import { useTensorFlowFaceSwap } from '@/hooks/useTensorFlowFaceSwap'
import { useARFilters } from '@/hooks/useARFilters'
import { usePerformanceHistory } from '@/hooks/usePerformanceHistory'
import { MORPHING_PRESETS, applyPreset, getPresetsByCategory } from '@/lib/morphingPresets'
import { PerformanceCharts } from '@/components/PerformanceCharts'
import { UltraHDExport } from '@/components/UltraHDExport'
import { StreamingConfig } from '@/components/StreamingConfig'
import { MultiCameraRecorder } from '@/components/MultiCameraRecorder'
import { Input } from '@/components/ui/input'
import {
  Camera,
  RefreshCw,
  Upload,
  Settings2,
  Monitor,
  Play,
  Pause,
  Video,
  Download,
  Share2,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Activity,
  Cpu,
  HardDrive,
  Zap,
  SlidersHorizontal,
  X,
  Eye,
  EyeOff,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Sparkles,
  Wand2,
  Filter,
  Users,
  Layers,
  Radio,
  Globe,
  Square,
  Record,
  Square as SquareStop,
  Trash2,
  Clock,
  Film,
  Key
} from 'lucide-react'

interface CameraDevice {
  deviceId: string
  label: string
  kind: 'videoinput'
}

export default function FaceMorphingApp() {
  const [isDark, setIsDark] = useState(true)
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null)
  const [cameras, setCameras] = useState<CameraDevice[]>([])
  const [isStreamActive, setIsStreamActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  
  // Face Swap Controls
  const [morphingIntensity, setMorphingIntensity] = useState(50)
  const [fusionType, setFusionType] = useState<'natural' | 'complete' | 'humorous'>('natural')
  const [targetOpacity, setTargetOpacity] = useState(100)
  const [skinColorAdjust, setSkinColorAdjust] = useState(0)
  const [syncExpressions, setSyncExpressions] = useState(true)
  const [showLandmarks, setShowLandmarks] = useState(false)
  const [multiFaceMode, setMultiFaceMode] = useState(false)
  const [maxFaces, setMaxFaces] = useState(1)
  
  // AR Filters
  const {
    filters,
    activeFilter,
    setActiveFilter,
    filterIntensity,
    setFilterIntensity,
    isFilterEnabled,
    setIsFilterEnabled,
    toggleFilter,
    resetFilters
  } = useARFilters()
  
  // Morphing Presets
  const [activePreset, setActivePreset] = useState<string | null>(null)
  
  // Streaming
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingPlatform, setStreamingPlatform] = useState<'youtube' | 'twitch' | null>(null)
  const [streamKey, setStreamKey] = useState('')
  
  // Performance metrics with real hook
  const { metrics, getPerformanceStatus } = usePerformanceMetrics(500)
  
  // Cache and buffer settings
  const [cacheTTL, setCacheTTL] = useState(500)
  const [bufferSize, setBufferSize] = useState(6)
  const [gpuPriority, setGpuPriority] = useState<'performance' | 'balanced' | 'quality'>('balanced')
  
  // Output settings
  const [outputResolution, setOutputResolution] = useState('1080p')
  const [previewMode, setPreviewMode] = useState<'simple' | 'sidebyside' | 'overlay'>('simple')
  const [previewSize, setPreviewSize] = useState<'small' | 'medium' | 'large' | 'fullscreen'>('large')
  
  // Camera settings
  const [cameraResolution, setCameraResolution] = useState('1080p')
  const [cameraFPS, setCameraFPS] = useState('30')
  
  // Detection settings
  const [detectionModel, setDetectionModel] = useState('scrfd')
  const [outputFormat, setOutputFormat] = useState('webm')
  
  // Image upload
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [imageHistory, setImageHistory] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  // Recording and screenshots with hook
  const {
    isRecording,
    recordingTime,
    formattedTime,
    recordings,
    screenshots,
    toggleRecording,
    takeScreenshot,
    downloadRecording,
    deleteRecording
  } = useMediaRecorder({
    videoElement: videoRef.current,
    canvasElement: canvasRef.current
  })
  
  // Face Detection (Simplified)
  const { isLoading: isMediaPipeLoading, isLoaded: isMediaPipeLoaded, detectedFaces } = useMediaPipeFaceMesh(
    videoRef.current,
    canvasRef.current,
    undefined, // No callback needed in simplified version
    {} // No options needed
  )
  
  // TensorFlow.js Face Swap
  const {
    isLoaded: isTFLoaded,
    isLoading: isTfLoading,
    error: tfError,
    swapFaces: tfSwapFaces,
    reset: tfReset
  } = useTensorFlowFaceSwap({
    intensity: morphingIntensity / 100,
    preserveExpression: syncExpressions,
    blendMode: fusionType
  })
  
  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    }
  }, [])
  
  // Get available cameras
  const getCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices()
      const videoDevices = devices.filter(device => device.kind === 'videoinput') as CameraDevice[]
      setCameras(videoDevices)
      if (videoDevices.length > 0 && !selectedCamera) {
        const firstDeviceId = videoDevices[0].deviceId || `camera-0`
        setSelectedCamera(firstDeviceId)
      }
    } catch (error) {
      console.error('Error getting cameras:', error)
    }
  }
  
  useEffect(() => {
    getCameras()
    
    // Listen for device changes
    navigator.mediaDevices.ondevicechange = () => {
      getCameras()
    }
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])
  
  // Start/Stop camera stream
  const toggleCamera = async () => {
    if (isStreamActive) {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
        setStream(null)
        setIsStreamActive(false)
      }
    } else {
      if (!selectedCamera) {
        console.error('No camera selected')
        return
      }
      
      try {
        const newStream = await navigator.mediaDevices.getUserMedia({
          video: {
            deviceId: selectedCamera,
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30 }
          }
        })
        setStream(newStream)
        setIsStreamActive(true)
        
        if (videoRef.current) {
          videoRef.current.srcObject = newStream
        }
      } catch (error) {
        console.error('Error starting camera:', error)
      }
    }
  }
  
  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        setUploadedImage(imageUrl)
        setImageHistory(prev => [imageUrl, ...prev.slice(0, 4)])
      }
      reader.readAsDataURL(file)
    }
  }
  
  // Handle screenshot
  const handleScreenshot = () => {
    takeScreenshot()
  }
  
  // Get performance status icon
  const getPerformanceStatusIcon = () => {
    const status = getPerformanceStatus()
    switch (status) {
      case 'excellent':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case 'good':
        return <CheckCircle2 className="w-5 h-5 text-blue-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-500" />
    }
  }
  
  // Get performance status text
  const getPerformanceStatusText = () => {
    const status = getPerformanceStatus()
    const statusMap = {
      excellent: 'Optimal',
      good: 'Bon',
      warning: 'Attention',
      critical: 'Critique'
    }
    return statusMap[status]
  }
  
  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'dark' : ''}`}>
      <div className="flex-1 bg-background text-foreground">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Face Morphing Studio
                </h1>
                <p className="text-xs text-muted-foreground">Morphing facial en temps réel avec MediaPipe & TensorFlow.js</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDark(!isDark)}
                className="gap-2"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {isDark ? 'Clair' : 'Sombre'}
              </Button>
              <Badge variant={isStreamActive ? 'default' : 'secondary'} className="gap-1">
                {isStreamActive ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    En direct
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    Hors ligne
                  </>
                )}
              </Badge>
              <div className="flex items-center gap-2 text-sm">
                {getPerformanceStatusIcon()}
                <span className="font-medium">{getPerformanceStatusText()}</span>
              </div>
            </div>
          </div>
        </header>
        
        {/* Main Content - 3 Columns */}
        <main className="container mx-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column - Sources and Controls */}
            <div className="space-y-6">
              {/* Camera Detection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Camera className="w-5 h-5" />
                    Source Vidéo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    {cameras.length > 0 && selectedCamera ? (
                      <Select 
                        value={selectedCamera} 
                        onValueChange={setSelectedCamera} 
                        disabled={isStreamActive}
                      >
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Sélectionner une webcam" />
                        </SelectTrigger>
                        <SelectContent>
                          {cameras.map((camera, index) => {
                            const deviceId = camera.deviceId || `camera-${index}`
                            return (
                              <SelectItem key={deviceId} value={deviceId}>
                                <div className="flex items-center gap-2">
                                  <Video className="w-4 h-4" />
                                  {camera.label || `Webcam ${index + 1}`}
                                </div>
                              </SelectItem>
                            )
                          })}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex-1 h-10 flex items-center justify-center text-sm text-muted-foreground border border-input rounded-md px-3">
                        {cameras.length === 0 ? "Aucune webcam détectée" : "Chargement..."}
                      </div>
                    )}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={getCameras}
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={toggleCamera}
                      disabled={!selectedCamera || selectedCamera === '' || isStreamActive}
                      className={`flex-1 ${isStreamActive ? 'bg-red-500 hover:bg-red-600' : ''}`}
                    >
                      {isStreamActive ? (
                        <>
                          <Pause className="w-4 h-4 mr-2" />
                          Arrêter
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Démarrer
                        </>
                      )}
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Résolution</label>
                    <Select value={outputResolution} onValueChange={setOutputResolution}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="480p">480p (SD)</SelectItem>
                        <SelectItem value="720p">720p (HD)</SelectItem>
                        <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                        <SelectItem value="4k">4K (UHD)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">FPS</label>
                    <Select value={cameraFPS} onValueChange={setCameraFPS}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 FPS</SelectItem>
                        <SelectItem value="24">24 FPS</SelectItem>
                        <SelectItem value="30">30 FPS</SelectItem>
                        <SelectItem value="60">60 FPS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {/* MediaPipe Status */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">MediaPipe Face Mesh</span>
                      {isMediaPipeLoading ? (
                        <Badge variant="secondary" className="gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          Chargement
                        </Badge>
                      ) : isMediaPipeLoaded ? (
                        <Badge variant="default" className="gap-1 bg-green-500">
                          <CheckCircle2 className="w-3 h-3" />
                          Prêt
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Erreur
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm mt-3">
                      <span className="text-muted-foreground">TensorFlow.js</span>
                      {isTfLoading ? (
                        <Badge variant="secondary" className="gap-1">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          Chargement
                        </Badge>
                      ) : isTFLoaded ? (
                        <Badge variant="default" className="gap-1 bg-blue-500">
                          <CheckCircle2 className="w-3 h-3" />
                          Prêt
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Erreur
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Image Upload */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ImageIcon className="w-5 h-5" />
                    Import d'Image
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary hover:bg-accent/5 transition-all"
                  >
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-1">
                      Glisser-déposer ou cliquer pour télécharger
                    </p>
                    <p className="text-xs text-muted-foreground">
                      JPG, PNG, WebP, HEIC, BMP, TIFF
                    </p>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  
                  {uploadedImage && (
                    <div className="space-y-2">
                      <div className="relative rounded-lg overflow-hidden border border-border">
                        <img
                          src={uploadedImage}
                          alt="Uploaded"
                          className="w-full h-32 object-cover"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 bg-black/50 hover:bg-black/70"
                          onClick={() => setUploadedImage(null)}
                        >
                          <X className="w-4 h-4 text-white" />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {imageHistory.length > 0 && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Historique récent</label>
                      <div className="flex gap-2">
                        {imageHistory.map((img, index) => (
                          <div
                            key={index}
                            onClick={() => setUploadedImage(img)}
                            className="w-12 h-12 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary transition-all"
                          >
                            <img src={img} alt={`History ${index}`} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {/* Face Swap Controls */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <SlidersHorizontal className="w-5 h-5" />
                    Contrôles Morphing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Intensité</label>
                      <Badge variant="outline">{morphingIntensity}%</Badge>
                    </div>
                    <Slider
                      value={[morphingIntensity]}
                      onValueChange={(value) => setMorphingIntensity(value[0])}
                      min={0}
                      max={100}
                      step={1}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>50%</span>
                      <span>100%</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Type de fusion</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'natural', label: 'Naturel', icon: '🎭' },
                        { id: 'complete', label: 'Complet', icon: '🔄' },
                        { id: 'humorous', label: 'Humoristique', icon: '😄' }
                      ].map((type) => (
                        <Button
                          key={type.id}
                          variant={fusionType === type.id ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setFusionType(type.id as any)}
                          className="flex flex-col gap-1 h-auto py-2"
                        >
                          <span className="text-lg">{type.icon}</span>
                          <span className="text-xs">{type.label}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Opacité visage cible</label>
                      <Badge variant="outline">{targetOpacity}%</Badge>
                    </div>
                    <Slider
                      value={[targetOpacity]}
                      onValueChange={(value) => setTargetOpacity(value[0])}
                      min={0}
                      max={100}
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Ajustement couleur peau</label>
                      <Badge variant="outline">{skinColorAdjust > 0 ? `+${skinColorAdjust}` : skinColorAdjust}</Badge>
                    </div>
                    <Slider
                      value={[skinColorAdjust]}
                      onValueChange={(value) => setSkinColorAdjust(value[0])}
                      min={-50}
                      max={50}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Sync expressions faciales</label>
                    <Switch
                      checked={syncExpressions}
                      onCheckedChange={setSyncExpressions}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Afficher landmarks</label>
                    <Switch
                      checked={showLandmarks}
                      onCheckedChange={setShowLandmarks}
                    />
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMorphingIntensity(50)
                      setTargetOpacity(100)
                      setSkinColorAdjust(0)
                    }}
                    className="w-full"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Réinitialiser
                  </Button>
                </CardContent>
              </Card>
              
              {/* Multi-Face Mode */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="w-5 h-5" />
                    Multi-Face
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Mode multi-visages</label>
                      <p className="text-xs text-muted-foreground">Détecter et swapper plusieurs visages</p>
                    </div>
                    <Switch
                      checked={multiFaceMode}
                      onCheckedChange={setMultiFaceMode}
                    />
                  </div>
                  
                  {multiFaceMode && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Nombre max de visages</label>
                        <Badge variant="outline">{maxFaces}</Badge>
                      </div>
                      <Slider
                        value={[maxFaces]}
                        onValueChange={(value) => setMaxFaces(value[0])}
                        min={1}
                        max={10}
                        step={1}
                      />
                      <p className="text-xs text-muted-foreground text-center">
                        Plus de visages = moins de performance
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {/* AR Filters */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Filter className="w-5 h-5" />
                    Filtres AR
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Filtre actif</label>
                      <p className="text-xs text-muted-foreground">{activeFilter.name}</p>
                    </div>
                    <Button
                      variant={isFilterEnabled ? 'default' : 'outline'}
                      size="sm"
                      onClick={toggleFilter}
                      className="gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      {isFilterEnabled ? 'Actif' : 'Inactif'}
                    </Button>
                  </div>
                  
                  <Tabs defaultValue="all" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="all" className="text-xs">Tous</TabsTrigger>
                      <TabsTrigger value="basic" className="text-xs">Base</TabsTrigger>
                      <TabsTrigger value="artistic" className="text-xs">Artistique</TabsTrigger>
                      <TabsTrigger value="fun" className="text-xs">Fun</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="all" className="mt-4">
                      <ScrollArea className="h-48">
                        <div className="grid grid-cols-3 gap-2">
                          {filters.map(filter => (
                            <Button
                              key={filter.id}
                              variant={activeFilter.id === filter.id && isFilterEnabled ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => setActiveFilter(filter)}
                              className="flex flex-col gap-1 h-auto py-2"
                            >
                              <span className="text-lg">{filter.icon}</span>
                              <span className="text-xs truncate">{filter.name}</span>
                            </Button>
                          ))}
                        </div>
                      </ScrollArea>
                    </TabsContent>
                    
                    {['basic', 'artistic', 'fun', 'cinematic'].map(category => (
                      <TabsContent key={category} value={category} className="mt-4">
                        <ScrollArea className="h-48">
                          <div className="grid grid-cols-3 gap-2">
                            {filters
                              .filter(f => f.category === category)
                              .map(filter => (
                                <Button
                                  key={filter.id}
                                  variant={activeFilter.id === filter.id && isFilterEnabled ? 'default' : 'outline'}
                                  size="sm"
                                  onClick={() => setActiveFilter(filter)}
                                  className="flex flex-col gap-1 h-auto py-2"
                                >
                                  <span className="text-lg">{filter.icon}</span>
                                  <span className="text-xs truncate">{filter.name}</span>
                                </Button>
                              ))}
                          </div>
                        </ScrollArea>
                      </TabsContent>
                    ))}
                  </Tabs>
                  
                  {isFilterEnabled && (
                    <div className="space-y-3 pt-3 border-t border-border">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Intensité du filtre</label>
                        <Badge variant="outline">{filterIntensity}%</Badge>
                      </div>
                      <Slider
                        value={[filterIntensity]}
                        onValueChange={(value) => setFilterIntensity(value[0])}
                        min={0}
                        max={100}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={resetFilters}
                        className="w-full gap-2"
                      >
                        <X className="w-4 h-4" />
                        Réinitialiser les filtres
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {/* Morphing Presets */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Wand2 className="w-5 h-5" />
                    Presets Pro
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Tabs defaultValue="professional" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="professional" className="text-xs">Pro</TabsTrigger>
                      <TabsTrigger value="creative" className="text-xs">Créatif</TabsTrigger>
                      <TabsTrigger value="subtle" className="text-xs">Subtil</TabsTrigger>
                      <TabsTrigger value="dramatic" className="text-xs">Dramatique</TabsTrigger>
                    </TabsList>
                    
                    {['professional', 'creative', 'subtle', 'dramatic'].map(category => (
                      <TabsContent key={category} value={category} className="mt-4">
                        <ScrollArea className="h-48">
                          <div className="space-y-2">
                            {getPresetsByCategory(category as any).map(preset => (
                              <Button
                                key={preset.id}
                                variant={activePreset === preset.id ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => {
                                  const settings = applyPreset(preset)
                                  setMorphingIntensity(settings.morphingIntensity)
                                  setFusionType(settings.fusionType)
                                  setTargetOpacity(settings.targetOpacity)
                                  setSkinColorAdjust(settings.skinColorAdjust)
                                  setSyncExpressions(settings.syncExpressions)
                                  setGpuPriority(settings.gpuPriority)
                                  setActivePreset(preset.id)
                                }}
                                className="w-full justify-start gap-3 h-auto py-3"
                              >
                                <span className="text-xl">{preset.icon}</span>
                                <div className="text-left">
                                  <p className="text-sm font-medium">{preset.name}</p>
                                  <p className="text-xs text-muted-foreground">{preset.description}</p>
                                </div>
                              </Button>
                            ))}
                          </div>
                        </ScrollArea>
                      </TabsContent>
                    ))}
                  </Tabs>
                  
                  {activePreset && (
                    <div className="pt-3 border-t border-border">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setActivePreset(null)
                          setMorphingIntensity(50)
                          setFusionType('natural')
                          setTargetOpacity(100)
                          setSkinColorAdjust(0)
                          setSyncExpressions(true)
                          setGpuPriority('balanced')
                        }}
                        className="w-full gap-2"
                      >
                        <X className="w-4 h-4" />
                        Effacer le preset
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Center Column - Pipeline and Performance */}
            <div className="space-y-6">
              {/* Pipeline Visualization */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Monitor className="w-5 h-5" />
                    Pipeline GPU
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Flux de traitement</span>
                      <Badge variant="outline">Temps réel</Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-1 text-xs">
                      {[
                        { label: 'Capture', color: 'bg-green-500' },
                        { label: 'Détection', color: 'bg-yellow-500' },
                        { label: 'Morphing', color: 'bg-blue-500' },
                        { label: 'Sortie', color: 'bg-purple-500' }
                      ].map((stage, i) => (
                        <div key={stage.label} className="relative">
                          <div className={`h-8 rounded ${stage.color} bg-opacity-20 border-2 ${stage.color.replace('bg-', 'border-')} flex items-center justify-center text-center px-1`}>
                            <span className="truncate">{stage.label}</span>
                          </div>
                          {i < 3 && <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-xs">→</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* Performance Metrics */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Métriques Temps Réel
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">FPS Entrée</span>
                          <Badge variant="outline" className="font-mono">{metrics.fpsInput.toFixed(1)}</Badge>
                        </div>
                        <Progress value={(metrics.fpsInput / 60) * 100} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">FPS Sortie</span>
                          <Badge variant="outline" className="font-mono">{metrics.fpsOutput.toFixed(1)}</Badge>
                        </div>
                        <Progress value={(metrics.fpsOutput / 60) * 100} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Latence</span>
                          <Badge variant="outline" className="font-mono">{Math.round(metrics.latency)}ms</Badge>
                        </div>
                        <Progress value={(metrics.latency / 200) * 100} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Frame drops</span>
                          <Badge variant={metrics.frameDrops > 0.3 ? 'destructive' : 'outline'} className="font-mono">
                            {metrics.frameDrops.toFixed(1)}%
                          </Badge>
                        </div>
                        <Progress value={metrics.frameDrops * 100} className="h-2" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* GPU/CPU Usage */}
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Cpu className="w-4 h-4" />
                      Utilisation Ressources
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">GPU (WebGL)</span>
                          <Badge variant="outline" className="font-mono">{Math.round(metrics.gpuUsage)}%</Badge>
                        </div>
                        <Progress value={metrics.gpuUsage} className="h-2" />
                        <p className="text-xs text-muted-foreground">Accélération matérielle via WebGL</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">CPU</span>
                          <Badge variant="outline" className="font-mono">{Math.round(metrics.cpuUsage)}%</Badge>
                        </div>
                        <Progress value={metrics.cpuUsage} className="h-2" />
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Mémoire</span>
                          <Badge variant="outline" className="font-mono">{metrics.memoryUsage.toFixed(1)} GB</Badge>
                        </div>
                        <Progress value={(metrics.memoryUsage / 16) * 100} className="h-2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Advanced Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Settings2 className="w-5 h-5" />
                    Paramètres Avancés
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Mode de priorité GPU</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'performance', label: 'Performance', icon: '⚡' },
                        { id: 'balanced', label: 'Équilibré', icon: '⚖️' },
                        { id: 'quality', label: 'Qualité', icon: '💎' }
                      ].map((mode) => (
                        <Button
                          key={mode.id}
                          variant={gpuPriority === mode.id ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setGpuPriority(mode.id as any)}
                          className="flex flex-col gap-1 h-auto py-2"
                        >
                          <span className="text-lg">{mode.icon}</span>
                          <span className="text-xs">{mode.label}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Cache TTL</label>
                      <Badge variant="outline">{cacheTTL}ms</Badge>
                    </div>
                    <Slider
                      value={[cacheTTL]}
                      onValueChange={(value) => setCacheTTL(value[0])}
                      min={100}
                      max={2000}
                      step={100}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Taille buffer</label>
                      <Badge variant="outline">{bufferSize} frames</Badge>
                    </div>
                    <Slider
                      value={[bufferSize]}
                      onValueChange={(value) => setBufferSize(value[0])}
                      min={3}
                      max={30}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Détection faciale</label>
                    <Select value={detectionModel} onValueChange={setDetectionModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scrfd">SCRFD (Recommandé)</SelectItem>
                        <SelectItem value="retinaface">RetinaFace</SelectItem>
                        <SelectItem value="mtcnn">MTCNN</SelectItem>
                        <SelectItem value="blazeface">BlazeFace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Fréquence de détection</span>
                      <Badge variant="outline">1/2</Badge>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {['1', '1/2', '1/3', '1/5', '1/10'].map((freq, i) => (
                        <Button
                          key={freq}
                          variant={i === 1 ? 'default' : 'outline'}
                          size="sm"
                          className="text-xs h-8"
                        >
                          {freq}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Output Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <HardDrive className="w-5 h-5" />
                    Format de Sortie
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Résolution de sortie</label>
                    <Select value={outputResolution} onValueChange={setOutputResolution}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="480p">480p</SelectItem>
                        <SelectItem value="720p">720p</SelectItem>
                        <SelectItem value="1080p">1080p</SelectItem>
                        <SelectItem value="4k">4K</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Format de fichier</label>
                    <Select value={outputFormat} onValueChange={setOutputFormat}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="webm">WebM (VP9)</SelectItem>
                        <SelectItem value="mp4">MP4 (H.264)</SelectItem>
                        <SelectItem value="gif">GIF animé</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Qualité</span>
                      <Badge variant="outline">80%</Badge>
                    </div>
                    <Slider value={[80]} max={100} />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mode de prévisualisation</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'simple', label: 'Simple', icon: '👁️' },
                        { id: 'sidebyside', label: 'Côte à côte', icon: '⬌' },
                        { id: 'overlay', label: 'Superposition', icon: '🔍' }
                      ].map((mode) => (
                        <Button
                          key={mode.id}
                          variant={previewMode === mode.id ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setPreviewMode(mode.id as any)}
                          className="flex flex-col gap-1 h-auto py-2"
                        >
                          <span className="text-lg">{mode.icon}</span>
                          <span className="text-xs">{mode.label}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Right Column - Preview and Output */}
            <div className="space-y-6">
              {/* Preview Window */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Eye className="w-5 h-5" />
                      Prévisualisation
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowLandmarks(!showLandmarks)}
                      >
                        {showLandmarks ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Maximize2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`relative rounded-lg overflow-hidden bg-black aspect-video flex items-center justify-center ${previewSize === 'fullscreen' ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
                    {isStreamActive ? (
                      <>
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className={`w-full h-full object-contain ${showLandmarks ? 'opacity-50' : ''}`}
                        />
                        <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full ${showLandmarks ? 'opacity-100' : 'opacity-0'}`} />
                        
                        {/* Overlay Info */}
                        <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded font-mono">
                          {Math.round(metrics.fpsOutput)} FPS
                        </div>
                        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded font-mono">
                          {outputResolution}
                        </div>
                        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded font-mono">
                          {Math.round(metrics.latency)}ms
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded font-mono">
                          {getPerformanceStatusText()}
                        </div>
                      </>
                    ) : (
                      <div className="text-center text-muted-foreground">
                        <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p>Démarrez la caméra pour la prévisualisation</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Quick Controls */}
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" className="flex-1" size="sm" onClick={handleScreenshot}>
                      <ImageIcon className="w-4 h-4 mr-2" />
                      Capture
                    </Button>
                    <Button
                      variant={isRecording ? 'destructive' : 'outline'}
                      className={`flex-1 ${isRecording ? 'animate-pulse' : ''}`}
                      size="sm"
                      onClick={toggleRecording}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      {isRecording ? formattedTime : 'Enregistrer'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Recordings List */}
              {recordings.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Video className="w-5 h-5" />
                      Enregistrements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="max-h-48">
                      <div className="space-y-2">
                        {recordings.map((recording, index) => (
                          <div key={recording.timestamp} className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                            <Video className="w-4 h-4 text-muted-foreground" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">
                                Enregistrement {index + 1}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {formatRecordingTime(recording.duration)}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => downloadRecording(recording)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteRecording(recording.timestamp)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
              
              {/* Output Controls */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Download className="w-5 h-5" />
                    Sortie
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" size="lg" disabled={!isStreamActive}>
                    <Play className="w-5 h-5 mr-2" />
                    Démarrer le streaming
                  </Button>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Statut</span>
                      <Badge variant="secondary">Hors ligne</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Spectateurs</span>
                      <Badge variant="outline">-</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Bitrate</span>
                      <Badge variant="outline">-</Badge>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <Button variant="outline" className="w-full" size="lg">
                    <Share2 className="w-5 h-5 mr-2" />
                    Partager
                  </Button>
                </CardContent>
              </Card>
              
              {/* Comparison View */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Activity className="w-5 h-5" />
                    Comparaison
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground text-center">Source</p>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        {isStreamActive ? (
                          <span className="text-xs text-muted-foreground">En direct</span>
                        ) : (
                          <Camera className="w-8 h-8 text-muted-foreground opacity-50" />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground text-center">Résultat</p>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">En attente</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Similarité</span>
                      <Badge variant="outline">-</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Détection</span>
                      <Badge variant="outline">-</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Qualité</span>
                      <Badge variant="outline">-</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Advanced Features Section */}
          <div className="mt-8 space-y-6">
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="performance" className="text-sm">
                  <Activity className="w-4 h-4 mr-2" />
                  Performance
                </TabsTrigger>
                <TabsTrigger value="export" className="text-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export HD
                </TabsTrigger>
                <TabsTrigger value="streaming" className="text-sm">
                  <Video className="w-4 h-4 mr-2" />
                  Streaming
                </TabsTrigger>
                <TabsTrigger value="multi-cam" className="text-sm">
                  <Layers className="w-4 h-4 mr-2" />
                  Multi-Cam
                </TabsTrigger>
              </TabsList>
              
              {/* Performance Tab */}
              <TabsContent value="performance" className="mt-6">
                <PerformanceCharts
                  fpsHistory={Array.from({ length: 60 }, (_, i) => 28 + Math.random() * 5)}
                  latencyHistory={Array.from({ length: 60 }, (_, i) => 80 + Math.random() * 20)}
                  gpuHistory={Array.from({ length: 60 }, (_, i) => 45 + Math.random() * 20)}
                  cpuHistory={Array.from({ length: 60 }, (_, i) => 30 + Math.random() * 15)}
                />
              </TabsContent>
              
              {/* Export Tab */}
              <TabsContent value="export" className="mt-6">
                <UltraHDExport />
              </TabsContent>
              
              {/* Streaming Tab */}
              <TabsContent value="streaming" className="mt-6">
                <StreamingConfig />
              </TabsContent>
              
              {/* Multi-Camera Tab */}
              <TabsContent value="multi-cam" className="mt-6">
                <MultiCameraRecorder availableCameras={cameras} />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}

// Helper function for formatting time
function formatRecordingTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}
