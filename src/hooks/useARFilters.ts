'use client'

import { useState, useCallback } from 'react'

export interface ARFilter {
  id: string
  name: string
  icon: string
  category: 'basic' | 'artistic' | 'cinematic' | 'fun'
  intensity: number
  apply: (ctx: CanvasRenderingContext2D, width: number, height: number) => void
}

// Predefined AR Filters
const AR_FILTERS: ARFilter[] = [
  // Basic Filters
  {
    id: 'none',
    name: 'Aucun',
    icon: '🚫',
    category: 'basic',
    intensity: 0,
    apply: () => {}
  },
  {
    id: 'blur',
    name: 'Flou doux',
    icon: '💨',
    category: 'basic',
    intensity: 30,
    apply: (ctx, width, height) => {
      ctx.filter = 'blur(3px)'
    }
  },
  {
    id: 'sharpen',
    name: 'Nette',
    icon: '🔍',
    category: 'basic',
    intensity: 50,
    apply: (ctx, width, height) => {
      ctx.filter = 'contrast(1.2) brightness(1.05)'
    }
  },
  {
    id: 'brightness',
    name: 'Lumineux',
    icon: '☀️',
    category: 'basic',
    intensity: 30,
    apply: (ctx, width, height) => {
      ctx.filter = 'brightness(1.3) saturate(1.1)'
    }
  },
  {
    id: 'contrast',
    name: 'Contrasté',
    icon: '◼️',
    category: 'basic',
    intensity: 50,
    apply: (ctx, width, height) => {
      ctx.filter = 'contrast(1.3) brightness(1.1)'
    }
  },
  // Artistic Filters
  {
    id: 'vintage',
    name: 'Vintage',
    icon: '📷',
    category: 'artistic',
    intensity: 50,
    apply: (ctx, width, height) => {
      ctx.filter = 'sepia(0.4) contrast(0.9) brightness(0.95)'
    }
  },
  {
    id: 'bw',
    name: 'Noir & Blanc',
    icon: '⬜',
    category: 'artistic',
    intensity: 100,
    apply: (ctx, width, height) => {
      ctx.filter = 'grayscale(1) contrast(1.1)'
    }
  },
  {
    id: 'cool',
    name: 'Froid',
    icon: '❄️',
    category: 'artistic',
    intensity: 60,
    apply: (ctx, width, height) => {
      ctx.filter = 'hue-rotate(180deg) saturate(0.7) brightness(1.1)'
    }
  },
  {
    id: 'warm',
    name: 'Chaleureux',
    icon: '🔥',
    category: 'artistic',
    intensity: 60,
    apply: (ctx, width, height) => {
      ctx.filter = 'saturate(1.3) sepia(0.2) brightness(1.05)'
    }
  },
  // Cinematic Filters
  {
    id: 'cinematic',
    name: 'Cinématique',
    icon: '🎬',
    category: 'cinematic',
    intensity: 70,
    apply: (ctx, width, height) => {
      ctx.filter = 'contrast(1.15) saturate(0.9) brightness(0.95)'
    }
  },
  {
    id: 'hdr',
    name: 'HDR',
    icon: '🌈',
    category: 'cinematic',
    intensity: 80,
    apply: (ctx, width, height) => {
      ctx.filter = 'saturate(1.4) contrast(1.2) brightness(1.1)'
    }
  },
  {
    id: 'film',
    name: 'Film',
    icon: '🎞',
    category: 'cinematic',
    intensity: 60,
    apply: (ctx, width, height) => {
      ctx.filter = 'sepia(0.15) contrast(1.1) brightness(1.0)'
    }
  },
  // Fun Filters
  {
    id: 'mirror',
    name: 'Miroir',
    icon: '🪞',
    category: 'fun',
    intensity: 100,
    apply: (ctx, width, height) => {
      ctx.save()
      ctx.scale(-1, 1)
      ctx.translate(-width, 0)
      ctx.restore()
    }
  },
  {
    id: 'invert',
    name: 'Inversé',
    icon: '🔄',
    category: 'fun',
    intensity: 100,
    apply: (ctx, width, height) => {
      ctx.filter = 'invert(1)'
    }
  },
  {
    id: 'cartoon',
    name: 'Bande dessinée',
    icon: '🎨',
    category: 'fun',
    intensity: 70,
    apply: (ctx, width, height) => {
      ctx.filter = 'contrast(1.3) saturate(1.5) brightness(1.1)'
    }
  },
  {
    id: 'neon',
    name: 'Néon',
    icon: '💡',
    category: 'fun',
    intensity: 80,
    apply: (ctx, width, height) => {
      ctx.filter = 'saturate(2) contrast(1.2) brightness(1.2)'
    }
  }
]

export function useARFilters() {
  const [activeFilter, setActiveFilter] = useState<ARFilter>(AR_FILTERS[0])
  const [filterIntensity, setFilterIntensity] = useState(50)
  const [isFilterEnabled, setIsFilterEnabled] = useState(false)
  
  const applyFilter = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ) => {
    if (!isFilterEnabled || activeFilter.id === 'none') return
    
    try {
      ctx.save()
      activeFilter.apply(ctx, width, height)
      ctx.restore()
    } catch (err) {
      console.error('Error applying filter:', err)
    }
  }, [isFilterEnabled, activeFilter])
  
  const toggleFilter = useCallback(() => {
    setIsFilterEnabled(!isFilterEnabled)
  }, [isFilterEnabled])
  
  const resetFilters = useCallback(() => {
    setIsFilterEnabled(false)
    setActiveFilter(AR_FILTERS[0])
    setFilterIntensity(50)
  }, [])
  
  return {
    filters: AR_FILTERS,
    activeFilter,
    setActiveFilter,
    filterIntensity,
    setFilterIntensity,
    isFilterEnabled,
    setIsFilterEnabled,
    applyFilter,
    toggleFilter,
    resetFilters
  }
}
