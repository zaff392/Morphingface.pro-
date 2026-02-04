'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Radio,
  Video,
  Wifi,
  Globe,
  Settings2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Users,
  Clock,
  Play,
  Square,
  Key
} from 'lucide-react'

interface StreamingConfigProps {
  onStreamStart?: (config: StreamConfig) => void
  onStreamStop?: () => void
}

interface StreamConfig {
  platform: 'youtube' | 'twitch' | 'facebook' | 'custom'
  rtmpUrl: string
  streamKey: string
  streamTitle: string
  streamDescription: string
  category: string
  quality: string
  enableRecording: boolean
}

const PLATFORMS = [
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '▶️',
    rtmpUrl: 'rtmp://a.rtmp.youtube.com/live2',
    helpUrl: 'https://www.youtube.com/live_dashboard'
  },
  {
    id: 'twitch',
    name: 'Twitch',
    icon: '🟣',
    rtmpUrl: 'rtmp://live.twitch.tv/app',
    helpUrl: 'https://dashboard.twitch.tv/u/broadcast'
  },
  {
    id: 'facebook',
    name: 'Facebook Live',
    icon: '📘',
    rtmpUrl: 'rtmps://live-api-s.facebook.com:443/rtmp',
    helpUrl: 'https://www.facebook.com/live/producer'
  },
  {
    id: 'custom',
    name: 'RTMP Custom',
    icon: '🌐',
    rtmpUrl: '',
    helpUrl: ''
  }
]

const CATEGORIES = [
  'Gaming',
  'Entertainment',
  'Music',
  'Sports',
  'Technology',
  'Education',
  'Lifestyle',
  'News & Politics'
]

const QUALITIES = [
  { id: '1080p', label: '1080p (Full HD)', bitrate: '8Mbps' },
  { id: '720p', label: '720p (HD)', bitrate: '4Mbps' },
  { id: '480p', label: '480p (SD)', bitrate: '2Mbps' },
  { id: 'auto', label: 'Automatique', bitrate: 'Auto' }
]

export function StreamingConfig({ onStreamStart, onStreamStop }: StreamingConfigProps) {
  const [config, setConfig] = useState<StreamConfig>({
    platform: 'youtube',
    rtmpUrl: 'rtmp://a.rtmp.youtube.com/live2',
    streamKey: '',
    streamTitle: '',
    streamDescription: '',
    category: 'Gaming',
    quality: '1080p',
    enableRecording: true
  })
  
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamDuration, setStreamDuration] = useState(0)
  const [viewerCount, setViewerCount] = useState(0)
  const [streamStatus, setStreamStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle')
  
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isStreaming) {
      interval = setInterval(() => {
        setStreamDuration(prev => prev + 1)
        // Simulate viewer count changes
        if (streamDuration % 30 === 0) {
          setViewerCount(prev => Math.min(1000, prev + Math.floor(Math.random() * 50)))
        }
      }, 1000)
    }
    
    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isStreaming, streamDuration])
  
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  const handlePlatformChange = (platformId: string) => {
    const platform = PLATFORMS.find(p => p.id === platformId)
    if (platform) {
      setConfig(prev => ({
        ...prev,
        platform: platformId as any,
        rtmpUrl: platform.rtmpUrl
      }))
    }
  }
  
  const handleStartStream = async () => {
    if (!config.streamKey) {
      alert('Veuillez entrer votre Stream Key')
      return
    }
    
    setStreamStatus('connecting')
    
    // Simulate connection delay
    setTimeout(() => {
      if (onStreamStart) {
        onStreamStart(config)
      }
      setIsStreaming(true)
      setStreamStatus('live')
      setViewerCount(0)
    }, 2000)
  }
  
  const handleStopStream = () => {
    if (onStreamStop) {
      onStreamStop()
    }
    setIsStreaming(false)
    setStreamStatus('idle')
    setStreamDuration(0)
  }
  
  const selectedPlatform = PLATFORMS.find(p => p.id === config.platform)
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Video className="w-5 h-5" />
          Streaming Professionnel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Platform Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium block mb-2">Plateforme de streaming</label>
          <div className="grid grid-cols-2 gap-3">
            {PLATFORMS.map(platform => (
              <Button
                key={platform.id}
                variant={config.platform === platform.id ? 'default' : 'outline'}
                size="lg"
                onClick={() => handlePlatformChange(platform.id)}
                className="flex flex-col gap-2 h-auto py-4"
              >
                <span className="text-3xl">{platform.icon}</span>
                <span className="text-sm font-medium">{platform.name}</span>
              </Button>
            ))}
          </div>
        </div>
        
        <Separator />
        
        {/* RTMP Configuration */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">RTMP URL</label>
            {config.platform === 'custom' ? (
              <Input
                value={config.rtmpUrl}
                onChange={(e) => setConfig(prev => ({ ...prev, rtmpUrl: e.target.value }))}
                placeholder="rtmp://example.com/live"
                className="font-mono"
              />
            ) : (
              <div className="p-3 bg-muted rounded-md font-mono text-sm break-all">
                {config.rtmpUrl}
              </div>
            )}
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Stream Key / Clé de stream</label>
            <div className="flex gap-2">
              <Input
                type="password"
                value={config.streamKey}
                onChange={(e) => setConfig(prev => ({ ...prev, streamKey: e.target.value }))}
                placeholder="Votre clé de stream"
                className="font-mono"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  setConfig(prev => ({ ...prev, streamKey: '' }))
                }}
              >
                <Key className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Obtenez votre Stream Key depuis le dashboard de {selectedPlatform?.name}
            </p>
          </div>
        </div>
        
        <Separator />
        
        {/* Stream Metadata */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Titre du stream</label>
            <Input
              value={config.streamTitle}
              onChange={(e) => setConfig(prev => ({ ...prev, streamTitle: e.target.value }))}
              placeholder="Mon Stream Incroyable"
              maxLength={100}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Input
              value={config.streamDescription}
              onChange={(e) => setConfig(prev => ({ ...prev, streamDescription: e.target.value }))}
              placeholder="Description de votre stream"
              maxLength={500}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Catégorie</label>
            <Select value={config.category} onValueChange={(value: any) => setConfig(prev => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Separator />
        
        {/* Quality Settings */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Qualité du stream</label>
            <div className="grid grid-cols-2 gap-2">
              {QUALITIES.map(quality => (
                <Button
                  key={quality.id}
                  variant={config.quality === quality.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setConfig(prev => ({ ...prev, quality: quality.id as any }))}
                >
                  {quality.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Switch
              checked={config.enableRecording}
              onCheckedChange={(checked) => setConfig(prev => ({ ...prev, enableRecording: checked }))}
            />
            <label className="text-sm font-medium">Enregistrer le stream localement</label>
          </div>
          {selectedPlatform?.helpUrl && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(selectedPlatform.helpUrl, '_blank')}
            >
              <Settings2 className="w-4 h-4 mr-2" />
              Dashboard {selectedPlatform.name}
            </Button>
          )}
        </div>
        
        <Separator />
        
        {/* Stream Status and Controls */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Statut</div>
              <Badge 
                variant={streamStatus === 'live' ? 'default' : 'outline'}
                className={streamStatus === 'live' ? 'bg-green-500' : ''}
              >
                {streamStatus === 'connecting' ? 'Connexion...' :
                 streamStatus === 'live' ? '🔴 EN DIRECT' :
                 streamStatus === 'error' ? 'Erreur' : 'Inactif'}
              </Badge>
            </div>
            
            <div>
              <div className="text-sm text-muted-foreground mb-1">Durée</div>
              <div className="text-2xl font-medium">
                {formatDuration(streamDuration)}
              </div>
            </div>
            
            <div>
              <div className="text-sm text-muted-foreground mb-1">Spectateurs</div>
              <div className="flex items-center gap-2 justify-center">
                <Users className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl font-medium">{viewerCount}</span>
              </div>
            </div>
          </div>
          
          {isStreaming ? (
            <Button
              variant="destructive"
              size="lg"
              onClick={handleStopStream}
              className="w-full"
            >
              <Square className="w-5 h-5 mr-2" />
              Arrêter le Streaming
            </Button>
          ) : (
            <Button
              variant="default"
              size="lg"
              onClick={handleStartStream}
              disabled={streamStatus === 'connecting'}
              className="w-full"
            >
              <Play className="w-5 h-5 mr-2" />
              Démarrer le Streaming
            </Button>
          )}
        </div>
        
        {streamStatus === 'live' && (
          <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500">
            <div className="flex items-center justify-center gap-2 text-green-700 dark:text-green-300">
              <CheckCircle2 className="w-6 h-6" />
              <div className="text-left">
                <p className="font-medium">Stream en cours !</p>
                <p className="text-sm">Votre stream est diffusé en direct sur {selectedPlatform?.name}</p>
                <p className="text-xs mt-1">
                  Qualité: {QUALITIES.find(q => q.id === config.quality)?.label}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
