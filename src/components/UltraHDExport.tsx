'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import {
  Download,
  Video,
  HardDrive,
  Zap,
  Settings2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Film
} from 'lucide-react'

export interface UltraHDExportProps {
  onExport?: (settings: ExportSettings) => void
  isRecording?: boolean
}

interface ExportSettings {
  resolution: '1080p' | '1440p' | '4K' | '5K' | '8K'
  format: 'webm' | 'mp4' | 'avi' | 'mov'
  codec: 'h264' | 'h265' | 'vp9' | 'av1' | 'prores'
  bitrate: number
  quality: number
  optimizeFor: 'web' | 'local' | 'broadcast'
}

const RESOLUTIONS = [
  { id: '1080p', label: '1080p (Full HD)', width: 1920, height: 1080, bitrate: 8 },
  { id: '1440p', label: '1440p (2K)', width: 2560, height: 1440, bitrate: 16 },
  { id: '4K', label: '4K (UHD)', width: 3840, height: 2160, bitrate: 32 },
  { id: '5K', label: '5K (5120x2880)', width: 5120, height: 2880, bitrate: 64 },
  { id: '8K', label: '8K (7680x4320)', width: 7680, height: 4320, bitrate: 128 }
]

const FORMATS = [
  { id: 'webm', label: 'WebM (VP9/AV1)', codecs: ['vp9', 'av1'], container: 'webm' },
  { id: 'mp4', label: 'MP4 (H.264/H.265)', codecs: ['h264', 'h265'], container: 'mp4' },
  { id: 'avi', label: 'AVI', codecs: ['h264'], container: 'avi' },
  { id: 'mov', label: 'MOV (ProRes)', codecs: ['prores', 'h264'], container: 'mov' }
]

const CODECS = [
  { id: 'h264', label: 'H.264 (AVC)', description: 'Compatible universel' },
  { id: 'h265', label: 'H.265 (HEVC)', description: 'Meilleure compression' },
  { id: 'vp9', label: 'VP9', description: 'Google VP9' },
  { id: 'av1', label: 'AV1', description: 'Nouvelle génération' },
  { id: 'prores', label: 'ProRes', description: 'Qualité broadcast' }
]

export function UltraHDExport({ onExport, isRecording = false }: UltraHDExportProps) {
  const [settings, setSettings] = useState<ExportSettings>({
    resolution: '4K',
    format: 'mp4',
    codec: 'h265',
    bitrate: 32,
    quality: 95,
    optimizeFor: 'local'
  })

  // Calculate estimated file size and export time using useMemo
  const { estimatedSize, estimatedTime } = useMemo(() => {
    const res = RESOLUTIONS.find(r => r.id === settings.resolution)
    if (!res) {
      return { estimatedSize: '', estimatedTime: '' }
    }

    const duration = 10 // Assume 10 minutes
    const bitrateMbps = res.bitrate * (settings.quality / 100)
    const sizeMB = (bitrateMbps * duration * 60) / 8 // Rough estimate

    return {
      estimatedSize: `${sizeMB.toFixed(1)} MB`,
      estimatedTime: `${duration} min`
    }
  }, [settings.resolution, settings.quality, settings.codec])
  
  const getResolutionInfo = () => {
    const res = RESOLUTIONS.find(r => r.id === settings.resolution)
    return res ? `${res.width}x${res.height}` : ''
  }
  
  const getCodecInfo = () => {
    const codec = CODECS.find(c => c.id === settings.codec)
    return codec
  }
  
  const handleExport = () => {
    if (onExport) {
      onExport(settings)
    }
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Film className="w-5 h-5" />
          Export Ultra HD
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Resolution Selection */}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium mb-2 block">Résolution</label>
            <Select value={settings.resolution} onValueChange={(value: any) => setSettings(prev => ({ ...prev, resolution: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {RESOLUTIONS.map(res => (
                  <SelectItem key={res.id} value={res.id}>
                    <div className="flex items-center justify-between">
                      <span>{res.label}</span>
                      <Badge variant="outline" className="ml-2">{res.width}x{res.height}</Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Résolution actuelle:</span>
              <p className="font-medium mt-1">{getResolutionInfo()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Pixels totaux:</span>
              <p className="font-medium mt-1">
                {settings.resolution === '4K' ? '8.3 MP' :
                 settings.resolution === '5K' ? '14.7 MP' :
                 settings.resolution === '8K' ? '33.2 MP' : '2.1 MP'}
              </p>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Format and Codec */}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium mb-2 block">Format de fichier</label>
            <Select value={settings.format} onValueChange={(value: any) => setSettings(prev => ({ ...prev, format: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FORMATS.map(fmt => (
                  <SelectItem key={fmt.id} value={fmt.id}>
                    <div>
                      <div className="font-medium">{fmt.label}</div>
                      <div className="text-xs text-muted-foreground">{fmt.codecs.join(', ')}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Codec vidéo</label>
            <Select value={settings.codec} onValueChange={(value: any) => setSettings(prev => ({ ...prev, codec: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CODECS.map(codec => (
                  <SelectItem key={codec.id} value={codec.id}>
                    <div>
                      <div className="font-medium">{codec.label}</div>
                      <div className="text-xs text-muted-foreground">{codec.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Separator />
        
        {/* Quality and Bitrate */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Qualité</label>
              <Badge variant="outline">{settings.quality}%</Badge>
            </div>
            <Slider
              value={[settings.quality]}
              onValueChange={(value) => setSettings(prev => ({ ...prev, quality: value[0] }))}
              min={50}
              max={100}
              step={1}
            />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Bitrate</label>
              <Badge variant="outline">{settings.bitrate} Mbps</Badge>
            </div>
            <Slider
              value={[settings.bitrate]}
              onValueChange={(value) => setSettings(prev => ({ ...prev, bitrate: value[0] }))}
              min={8}
              max={128}
              step={1}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>8 Mbps (1080p)</span>
              <span>128 Mbps (8K)</span>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Optimization Target */}
        <div className="space-y-3">
          <label className="text-sm font-medium mb-2 block">Optimiser pour</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'web', label: 'Web', icon: '🌐', description: 'Streaming en ligne' },
              { id: 'local', label: 'Local', icon: '💻', description: 'Stockage local' },
              { id: 'broadcast', label: 'Broadcast', icon: '📺', description: 'TV Professionnel' }
            ].map(opt => (
              <Button
                key={opt.id}
                variant={settings.optimizeFor === opt.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSettings(prev => ({ ...prev, optimizeFor: opt.id as any }))}
                className="flex flex-col gap-1 h-auto py-3"
              >
                <span className="text-2xl">{opt.icon}</span>
                <span className="text-xs">{opt.label}</span>
              </Button>
            ))}
          </div>
        </div>
        
        <Separator />
        
        {/* Estimated Info */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <HardDrive className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Taille estimée:</span>
            </div>
            <p className="text-lg font-medium">{estimatedSize}</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Durée estimée:</span>
            </div>
            <p className="text-lg font-medium">{estimatedTime}</p>
          </div>
        </div>
        
        <Separator />
        
        {/* Export Button */}
        <Button
          onClick={handleExport}
          disabled={isRecording}
          className="w-full"
          size="lg"
        >
          <Download className="w-5 h-5 mr-2" />
          {isRecording ? 'Enregistrement en cours...' : 'Exporter en Ultra HD'}
        </Button>
        
        {isRecording && (
          <div className="text-center text-sm text-muted-foreground mt-2">
            <AlertCircle className="w-4 h-4 inline-block mr-1" />
            L'export sera disponible après l'arrêt de l'enregistrement
          </div>
        )}
      </CardContent>
    </Card>
  )
}
