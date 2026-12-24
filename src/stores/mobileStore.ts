import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  applyColorTheme,
  DEFAULT_BACKGROUND_PRESET,
  DEFAULT_COLOR_THEME,
  type BackgroundPresetId,
  type ColorThemeId,
} from '@/constants/themes'

export type MobileTab = 'library' | 'favorites' | 'appearance'
export type PlayMode = 'list' | 'single' | 'shuffle'

export interface LocalTrack {
  id: string
  title: string
  artist: string
  url: string
  duration: number
  fileName: string
}

interface MobileStore {
  appearance: 'dark' | 'light'
  colorTheme: ColorThemeId
  backgroundPreset: BackgroundPresetId
  ambientAnimation: boolean
  activeTab: MobileTab
  playMode: PlayMode
  playbackRate: number
  favoriteIds: string[]

  // Runtime session state (not persisted because blob URLs are session-scoped)
  tracks: LocalTrack[]
  currentTrackId: string | null
  isPlaying: boolean
  fullPlayerOpen: boolean

  setAppearance: (appearance: 'dark' | 'light') => void
  setColorTheme: (theme: ColorThemeId) => void
  setBackgroundPreset: (preset: BackgroundPresetId) => void
  setAmbientAnimation: (enabled: boolean) => void
  setActiveTab: (tab: MobileTab) => void
  cyclePlayMode: () => void
  cyclePlaybackRate: () => void
  toggleFavorite: (id: string) => void

  addFiles: (files: FileList) => number
  removeTrack: (id: string) => void
  playTrack: (id: string) => void
  setIsPlaying: (playing: boolean) => void
  setFullPlayerOpen: (open: boolean) => void
  updateTrackDuration: (id: string, duration: number) => void
  playNext: () => void
  playPrev: () => void
}

const parseTrackName = (fileName: string): { title: string; artist: string } => {
  const base = fileName.replace(/\.[^/.]+$/, '').trim()
  const parts = base.split(/\s[-–—]\s/)
  if (parts.length >= 2) {
    return {
      artist: parts[0].trim() || '未知歌手',
      title: parts.slice(1).join(' - ').trim() || base,
    }
  }
  return { title: base || '未知曲目', artist: '本地音乐' }
}

const RATES = [1, 1.25, 1.5, 0.75]

export const useMobileStore = create<MobileStore>()(
  persist(
    (set, get) => ({
      appearance: 'dark',
      colorTheme: DEFAULT_COLOR_THEME,
      backgroundPreset: DEFAULT_BACKGROUND_PRESET,
      ambientAnimation: true,
      activeTab: 'library',
      playMode: 'list',
      playbackRate: 1,
      favoriteIds: [],

      tracks: [],
      currentTrackId: null,
      isPlaying: false,
      fullPlayerOpen: false,

      setAppearance: (appearance) => {
        document.documentElement.classList.toggle('dark', appearance === 'dark')
        set({ appearance })
      },
      setColorTheme: (colorTheme) => {
        const applied = applyColorTheme(colorTheme)
        set({ colorTheme: applied })
      },
      setBackgroundPreset: (backgroundPreset) => set({ backgroundPreset }),
      setAmbientAnimation: (ambientAnimation) => set({ ambientAnimation }),
      setActiveTab: (activeTab) => set({ activeTab }),
      cyclePlayMode: () =>
        set((state) => ({
          playMode:
            state.playMode === 'list'
              ? 'single'
              : state.playMode === 'single'
                ? 'shuffle'
                : 'list',
        })),
      cyclePlaybackRate: () =>
        set((state) => {
          const idx = RATES.indexOf(state.playbackRate)
          return { playbackRate: RATES[(idx + 1) % RATES.length] }
        }),
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((item) => item !== id)
            : [id, ...state.favoriteIds],
        })),

      addFiles: (files) => {
        const existing = get().tracks
        const existingNames = new Set(existing.map((t) => t.fileName))
        const added: LocalTrack[] = []
        Array.from(files).forEach((file) => {
          if (!file.type.startsWith('audio/') && !/\.(mp3|flac|wav|m4a|ogg|aac|opus)$/i.test(file.name)) {
            return
          }
          if (existingNames.has(file.name)) return
          const { title, artist } = parseTrackName(file.name)
          added.push({
            id: `local-${file.name}-${file.size}`,
            title,
            artist,
            url: URL.createObjectURL(file),
            duration: 0,
            fileName: file.name,
          })
        })
        if (added.length > 0) {
          const nextTracks = [...added, ...existing]
          set({
            tracks: nextTracks,
            currentTrackId: get().currentTrackId || added[0].id,
          })
        }
        return added.length
      },

      removeTrack: (id) =>
        set((state) => {
          const target = state.tracks.find((t) => t.id === id)
          if (target) URL.revokeObjectURL(target.url)
          const tracks = state.tracks.filter((t) => t.id !== id)
          const isCurrent = state.currentTrackId === id
          return {
            tracks,
            currentTrackId: isCurrent ? (tracks[0]?.id ?? null) : state.currentTrackId,
            isPlaying: isCurrent ? false : state.isPlaying,
          }
        }),

      playTrack: (id) => set({ currentTrackId: id, isPlaying: true }),
      setIsPlaying: (isPlaying) => set({ isPlaying }),
      setFullPlayerOpen: (fullPlayerOpen) => set({ fullPlayerOpen }),
      updateTrackDuration: (id, duration) =>
        set((state) => ({
          tracks: state.tracks.map((t) => (t.id === id ? { ...t, duration } : t)),
        })),

      playNext: () => {
        const { tracks, currentTrackId, playMode } = get()
        if (tracks.length === 0) return
        if (playMode === 'shuffle' && tracks.length > 1) {
          const candidates = tracks.filter((t) => t.id !== currentTrackId)
          const pick = candidates[Math.floor(Math.random() * candidates.length)]
          set({ currentTrackId: pick.id, isPlaying: true })
          return
        }
        const idx = tracks.findIndex((t) => t.id === currentTrackId)
        const next = tracks[(idx + 1) % tracks.length]
        set({ currentTrackId: next.id, isPlaying: true })
      },

      playPrev: () => {
        const { tracks, currentTrackId } = get()
        if (tracks.length === 0) return
        const idx = tracks.findIndex((t) => t.id === currentTrackId)
        const prev = tracks[(idx - 1 + tracks.length) % tracks.length]
        set({ currentTrackId: prev.id, isPlaying: true })
      },
    }),
    {
      name: 'sollin-android-ui',
      partialize: (state) => ({
        appearance: state.appearance,
        colorTheme: state.colorTheme,
        backgroundPreset: state.backgroundPreset,
        ambientAnimation: state.ambientAnimation,
        playMode: state.playMode,
        favoriteIds: state.favoriteIds,
      }),
    },
  ),
)
