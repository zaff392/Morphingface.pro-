export interface MorphingPreset {
  id: string
  name: string
  description: string
  icon: string
  category: 'professional' | 'creative' | 'subtle' | 'dramatic'
  settings: {
    intensity: number
    fusionType: 'natural' | 'complete' | 'humorous'
    targetOpacity: number
    skinColorAdjust: number
    syncExpressions: boolean
    gpuPriority: 'performance' | 'balanced' | 'quality'
  }
}

// Professional Morphing Presets
export const MORPHING_PRESETS: MorphingPreset[] = [
  // Professional Presets
  {
    id: 'professional-realistic',
    name: 'Réaliste Professionnel',
    description: 'Morphing subtil et naturel pour résultats professionnels',
    icon: '👔',
    category: 'professional',
    settings: {
      intensity: 45,
      fusionType: 'natural',
      targetOpacity: 95,
      skinColorAdjust: 10,
      syncExpressions: true,
      gpuPriority: 'balanced'
    }
  },
  {
    id: 'professional-subtle',
    name: 'Subtil Pro',
    description: 'Transformations légères, quasi imperceptibles',
    icon: '🎭',
    category: 'professional',
    settings: {
      intensity: 25,
      fusionType: 'natural',
      targetOpacity: 90,
      skinColorAdjust: 5,
      syncExpressions: true,
      gpuPriority: 'quality'
    }
  },
  {
    id: 'professional-broadcast',
    name: 'Broadcast',
    description: 'Optimisé pour le streaming et la télévision',
    icon: '📺',
    category: 'professional',
    settings: {
      intensity: 55,
      fusionType: 'natural',
      targetOpacity: 100,
      skinColorAdjust: 15,
      syncExpressions: true,
      gpuPriority: 'performance'
    }
  },
  // Creative Presets
  {
    id: 'creative-artist',
    name: 'Artiste',
    description: 'Résultats artistiques et expressifs',
    icon: '🎨',
    category: 'creative',
    settings: {
      intensity: 70,
      fusionType: 'humorous',
      targetOpacity: 85,
      skinColorAdjust: 25,
      syncExpressions: true,
      gpuPriority: 'balanced'
    }
  },
  {
    id: 'creative-anime',
    name: 'Anime',
    description: 'Style manga japonais accentué',
    icon: '🌸',
    category: 'creative',
    settings: {
      intensity: 80,
      fusionType: 'complete',
      targetOpacity: 90,
      skinColorAdjust: 40,
      syncExpressions: false,
      gpuPriority: 'balanced'
    }
  },
  {
    id: 'creative-vintage',
    name: 'Vintage Retro',
    description: 'Effet années 80-90',
    icon: '📼',
    category: 'creative',
    settings: {
      intensity: 65,
      fusionType: 'natural',
      targetOpacity: 80,
      skinColorAdjust: 20,
      syncExpressions: true,
      gpuPriority: 'quality'
    }
  },
  // Subtle Presets
  {
    id: 'subtle-minimal',
    name: 'Minimal',
    description: 'Changements à peine visibles',
    icon: '🌑',
    category: 'subtle',
    settings: {
      intensity: 15,
      fusionType: 'natural',
      targetOpacity: 85,
      skinColorAdjust: 0,
      syncExpressions: true,
      gpuPriority: 'quality'
    }
  },
  {
    id: 'subtle-soft',
    name: 'Doux',
    description: 'Transitions fluides et adoucies',
    icon: '☁️',
    category: 'subtle',
    settings: {
      intensity: 30,
      fusionType: 'natural',
      targetOpacity: 88,
      skinColorAdjust: 8,
      syncExpressions: true,
      gpuPriority: 'balanced'
    }
  },
  {
    id: 'subtle-gradual',
    name: 'Progressif',
    description: 'Intensité progressive sur le temps',
    icon: '📈',
    category: 'subtle',
    settings: {
      intensity: 35,
      fusionType: 'natural',
      targetOpacity: 90,
      skinColorAdjust: 12,
      syncExpressions: true,
      gpuPriority: 'balanced'
    }
  },
  // Dramatic Presets
  {
    id: 'dramatic-extreme',
    name: 'Extrême',
    description: 'Transformations maximales et visibles',
    icon: '⚡',
    category: 'dramatic',
    settings: {
      intensity: 100,
      fusionType: 'complete',
      targetOpacity: 100,
      skinColorAdjust: 50,
      syncExpressions: false,
      gpuPriority: 'performance'
    }
  },
  {
    id: 'dramatic-hyper',
    name: 'Hyper',
    description: 'Effets démesurés et créatifs',
    icon: '🚀',
    category: 'dramatic',
    settings: {
      intensity: 95,
      fusionType: 'humorous',
      targetOpacity: 100,
      skinColorAdjust: 45,
      syncExpressions: false,
      gpuPriority: 'performance'
    }
  },
  {
    id: 'dramatic-neon',
    name: 'Néon Glow',
    description: 'Effets lumineux et colorés',
    icon: '💫',
    category: 'dramatic',
    settings: {
      intensity: 85,
      fusionType: 'humorous',
      targetOpacity: 95,
      skinColorAdjust: 35,
      syncExpressions: false,
      gpuPriority: 'balanced'
    }
  }
]

// Helper function to apply preset
export function applyPreset(preset: MorphingPreset) {
  return {
    morphingIntensity: preset.settings.intensity,
    fusionType: preset.settings.fusionType,
    targetOpacity: preset.settings.targetOpacity,
    skinColorAdjust: preset.settings.skinColorAdjust,
    syncExpressions: preset.settings.syncExpressions,
    gpuPriority: preset.settings.gpuPriority
  }
}

// Get presets by category
export function getPresetsByCategory(category: MorphingPreset['category']) {
  return MORPHING_PRESETS.filter(p => p.category === category)
}

// Search presets
export function searchPresets(query: string) {
  const lowerQuery = query.toLowerCase()
  return MORPHING_PRESETS.filter(preset =>
    preset.name.toLowerCase().includes(lowerQuery) ||
    preset.description.toLowerCase().includes(lowerQuery)
  )
}
