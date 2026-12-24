import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  ChevronDown,
  Disc3,
  FolderPlus,
  Heart,
  Music,
  Palette,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react'
import {
  BACKGROUND_PRESETS,
  COLOR_THEMES,
  getBackgroundPresetById,
  getColorThemeById,
} from '@/constants/themes'
import { useMobileStore, type LocalTrack } from '@/stores/mobileStore'

const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

export default function App() {
  const {
    appearance,
    colorTheme,
    backgroundPreset,
    ambientAnimation,
    activeTab,
    playMode,
    playbackRate,
    favoriteIds,
    tracks,
    currentTrackId,
    isPlaying,
    fullPlayerOpen,
    setAppearance,
    setColorTheme,
    setBackgroundPreset,
    setAmbientAnimation,
    setActiveTab,
    cyclePlayMode,
    cyclePlaybackRate,
    toggleFavorite,
    addFiles,
    playTrack,
    setIsPlaying,
    setFullPlayerOpen,
    updateTrackDuration,
    playNext,
    playPrev,
  } = useMobileStore()

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  const currentTrack: LocalTrack | null = useMemo(
    () => tracks.find((t) => t.id === currentTrackId) || null,
    [tracks, currentTrackId],
  )

  const favoriteTracks = useMemo(
    () => tracks.filter((t) => favoriteIds.includes(t.id)),
    [tracks, favoriteIds],
  )

  const preset = getBackgroundPresetById(backgroundPreset)
  const bgStyle = appearance === 'dark' ? preset.dark : preset.light
  const activeColor = getColorThemeById(colorTheme)

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2200)
  }

  // Sync audio element source and playback
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (!currentTrack) {
      audio.pause()
      audio.removeAttribute('src')
      setCurrentTime(0)
      setDuration(0)
      return
    }
    if (audio.src !== currentTrack.url) {
      audio.src = currentTrack.url
      setCurrentTime(0)
    }
    audio.playbackRate = playbackRate
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false))
    } else {
      audio.pause()
    }
  }, [currentTrack, isPlaying, playbackRate, setIsPlaying])

  // Android lock-screen / notification MediaSession controls
  useEffect(() => {
    if (!('mediaSession' in navigator) || !currentTrack) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.artist,
      album: 'Sollin Music',
    })
    navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true))
    navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false))
    navigator.mediaSession.setActionHandler('previoustrack', () => playPrev())
    navigator.mediaSession.setActionHandler('nexttrack', () => playNext())
  }, [currentTrack, playNext, playPrev, setIsPlaying])

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    const count = addFiles(files)
    e.target.value = ''
    if (count > 0) {
      showToast(`已导入 ${count} 首本地音乐`)
      setActiveTab('library')
    } else {
      showToast('未发现新的音频文件')
    }
  }

  const handleEnded = () => {
    const audio = audioRef.current
    if (playMode === 'single' && audio) {
      audio.currentTime = 0
      audio.play().catch(() => setIsPlaying(false))
      return
    }
    playNext()
  }

  const handleSeek = (value: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = value
    setCurrentTime(value)
  }

  const renderTrackList = (list: LocalTrack[], emptyHint: string) => {
    if (list.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary-500/15 text-primary-500 flex items-center justify-center mb-4">
            <Music className="w-8 h-8" />
          </div>
          <p className="text-base font-semibold text-gray-900 dark:text-white">{emptyHint}</p>
          <p className="text-xs text-gray-500 dark:text-white/60 mt-1.5 max-w-xs">
            纯净本地播放 · 无登录 · 无内置源
          </p>
          <button
            type="button"
            onClick={handleImportClick}
            className="mt-6 px-6 py-3 rounded-full bg-primary-500 active:scale-95 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg transition-transform"
          >
            <FolderPlus className="w-4 h-4" />
            导入手机本地音乐
          </button>
        </div>
      )
    }

    return (
      <div className="space-y-2 pb-4">
        {list.map((track) => {
          const active = track.id === currentTrackId
          const liked = favoriteIds.includes(track.id)
          return (
            <div
              key={track.id}
              onClick={() => playTrack(track.id)}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl backdrop-blur-md transition-all active:scale-[0.99] cursor-pointer ${
                active
                  ? 'bg-primary-500/20 border border-primary-500/50'
                  : 'bg-white/55 dark:bg-white/[0.06] border border-black/5 dark:border-white/10'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  active
                    ? 'bg-primary-500 text-white'
                    : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-white/75'
                }`}
              >
                {active && isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold truncate ${
                    active ? 'text-primary-500' : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {track.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-white/60 truncate mt-0.5">
                  {track.artist}
                  {track.duration > 0 ? ` · ${formatTime(track.duration)}` : ''}
                </p>
              </div>
              <button
                type="button"
                aria-label="喜欢"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavorite(track.id)
                }}
                className="p-2 rounded-full active:scale-90 transition-transform"
              >
                <Heart
                  className={`w-4 h-4 ${
                    liked ? 'text-primary-500 fill-primary-500' : 'text-gray-400 dark:text-white/40'
                  }`}
                />
              </button>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="relative h-full w-full flex flex-col overflow-hidden text-gray-900 dark:text-white select-none">
      {/* Hidden Audio & File Input */}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration
          setDuration(d)
          if (currentTrack && Number.isFinite(d)) {
            updateTrackDuration(currentTrack.id, d)
          }
        }}
        onEnded={handleEnded}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={handleFilesSelected}
      />

      {/* Ambient Popular Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 transition-all duration-700" style={{ background: bgStyle.baseColor }} />
        <div className="absolute inset-0 transition-all duration-700" style={{ background: bgStyle.gradientBackground }} />
        <div
          className={`absolute inset-0 transition-all duration-700 ${ambientAnimation ? 'ambient-aurora-layer' : ''}`}
          style={{ background: bgStyle.accentBackground }}
        />
        <div className="absolute inset-0" style={{ background: bgStyle.veilBackground }} />
      </div>

      {/* Minimal Top Bar — Zero redundant buttons */}
      <header className="relative z-10 pt-safe px-4 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            {activeTab === 'library' ? '本地曲库' : activeTab === 'favorites' ? '我的喜欢' : '主题与背景'}
          </h1>
        </div>
        {activeTab !== 'appearance' && (
          <button
            type="button"
            onClick={handleImportClick}
            className="px-3.5 py-2 rounded-full bg-primary-500 active:scale-95 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-md transition-transform"
          >
            <FolderPlus className="w-3.5 h-3.5" />
            导入音乐
          </button>
        )}
      </header>

      {/* Main Scroll Area */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4">
        {activeTab === 'library' && renderTrackList(tracks, '还没有本地音乐')}
        {activeTab === 'favorites' && renderTrackList(favoriteTracks, '还没有收藏的歌曲')}
        {activeTab === 'appearance' && (
          <div className="space-y-6 pb-8">
            {/* Appearance mode + Ambient switch */}
            <div className="rounded-2xl p-3.5 bg-white/60 dark:bg-white/[0.06] backdrop-blur-xl border border-black/5 dark:border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAppearance('dark')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                    appearance === 'dark'
                      ? 'bg-primary-500 text-white shadow-sm'
                      : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-white/75'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  深色
                </button>
                <button
                  type="button"
                  onClick={() => setAppearance('light')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
                    appearance === 'light'
                      ? 'bg-primary-500 text-white shadow-sm'
                      : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-white/75'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  浅色
                </button>
              </div>
              <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={ambientAnimation}
                  onChange={(e) => setAmbientAnimation(e.target.checked)}
                  className="rounded accent-primary-500 w-4 h-4"
                />
                动态流光
              </label>
            </div>

            {/* 10 Popular Color Themes */}
            <section>
              <h2 className="text-sm font-bold mb-2.5 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-primary-500" />
                流行主题色（10款）
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {COLOR_THEMES.map((item) => {
                  const active = colorTheme === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setColorTheme(item.id)}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border-2 text-left transition-all backdrop-blur-md active:scale-[0.98] ${
                        active
                          ? 'border-primary-500 bg-primary-500/15'
                          : 'border-transparent bg-white/55 dark:bg-white/[0.06]'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full flex-shrink-0 shadow-sm"
                        style={{ background: `linear-gradient(135deg, ${item.previewHex}, ${item.secondaryHex})` }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className={`text-xs font-semibold truncate ${active ? 'text-primary-500' : ''}`}>
                          {item.name}
                        </p>
                        <p className="text-[10px] opacity-60 truncate">{item.tag}</p>
                      </div>
                      {active && <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </section>

            {/* 10 Popular Ambient Backgrounds */}
            <section>
              <h2 className="text-sm font-bold mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary-500" />
                流行氛围背景（10款）
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {BACKGROUND_PRESETS.map((item) => {
                  const active = backgroundPreset === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBackgroundPreset(item.id)}
                      className={`relative h-20 rounded-2xl overflow-hidden border-2 text-left transition-all active:scale-[0.98] ${
                        active ? 'border-primary-500 ring-2 ring-primary-500/30' : 'border-white/15'
                      }`}
                      style={{ background: item.previewCss }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="relative h-full p-2.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-white/90">
                            {item.tag}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Compact Floating Mini Player — Only essential controls */}
      {currentTrack && (
        <div className="relative z-20 px-3 pb-2">
          <div
            onClick={() => setFullPlayerOpen(true)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/80 dark:bg-gray-900/75 backdrop-blur-2xl border border-black/5 dark:border-white/15 shadow-xl cursor-pointer"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-md animate-disc ${
                isPlaying ? '' : 'animate-disc-paused'
              }`}
              style={{ background: `linear-gradient(135deg, ${activeColor.previewHex}, ${activeColor.secondaryHex})` }}
            >
              <Disc3 className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{currentTrack.title}</p>
              <p className="text-xs opacity-60 truncate">{currentTrack.artist}</p>
            </div>
            <button
              type="button"
              aria-label={isPlaying ? '暂停' : '播放'}
              onClick={(e) => {
                e.stopPropagation()
                setIsPlaying(!isPlaying)
              }}
              className="w-9 h-9 rounded-full bg-primary-500 text-white flex items-center justify-center active:scale-90 transition-transform"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              aria-label="下一曲"
              onClick={(e) => {
                e.stopPropagation()
                playNext()
              }}
              className="p-2 rounded-full active:scale-90 transition-transform opacity-80"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Minimal 3-Tab Bottom Navigation Bar */}
      <nav className="relative z-20 pb-safe pt-2 px-6 bg-white/75 dark:bg-gray-950/70 backdrop-blur-2xl border-t border-black/5 dark:border-white/10 flex items-center justify-around">
        {(
          [
            { id: 'library', label: '曲库', icon: Music },
            { id: 'favorites', label: '喜欢', icon: Heart },
            { id: 'appearance', label: '外观', icon: Palette },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-colors ${
                active ? 'text-primary-500' : 'text-gray-500 dark:text-white/55'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-medium">{label}</span>
            </button>
          )
        })}
      </nav>

      {/* Immersive Full-Screen Player Sheet */}
      {fullPlayerOpen && currentTrack && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between pt-safe pb-safe px-6 text-white overflow-hidden">
          <div className="absolute inset-0 z-0" style={{ background: preset.dark.baseColor }} />
          <div className="absolute inset-0 z-0" style={{ background: preset.dark.gradientBackground }} />
          <div
            className={`absolute inset-0 z-0 ${ambientAnimation ? 'ambient-aurora-layer' : ''}`}
            style={{ background: preset.dark.accentBackground }}
          />
          <div className="absolute inset-0 z-0 bg-black/25 backdrop-blur-xl" />

          {/* Header: only collapse + speed */}
          <div className="relative z-10 flex items-center justify-between pt-2">
            <button
              type="button"
              aria-label="收起播放器"
              onClick={() => setFullPlayerOpen(false)}
              className="p-2 -ml-2 rounded-full bg-white/10 active:scale-90 transition-transform"
            >
              <ChevronDown className="w-6 h-6" />
            </button>
            <span className="text-xs font-medium tracking-wider uppercase opacity-70">正在播放</span>
            <button
              type="button"
              onClick={cyclePlaybackRate}
              className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-semibold active:scale-95 transition-transform"
            >
              {playbackRate}x
            </button>
          </div>

          {/* Rotating Disc Artwork */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto py-6">
            <div
              className={`w-60 h-60 rounded-full p-2 shadow-2xl border-4 border-white/15 flex items-center justify-center animate-disc ${
                isPlaying ? '' : 'animate-disc-paused'
              }`}
              style={{
                background: `radial-gradient(circle at 30% 30%, ${activeColor.secondaryHex}, ${activeColor.previewHex} 55%, #090d1a 100%)`,
              }}
            >
              <div className="w-20 h-20 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Disc3 className="w-9 h-9 text-white/90" />
              </div>
            </div>
            <div className="mt-8 text-center w-full px-2">
              <h2 className="text-xl font-bold truncate">{currentTrack.title}</h2>
              <p className="text-sm text-white/70 truncate mt-1">{currentTrack.artist}</p>
            </div>
          </div>

          {/* Progress & 5 Core Controls */}
          <div className="relative z-10 space-y-6 pb-4">
            <div>
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.5}
                value={Math.min(currentTime, duration || 1)}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="w-full accent-primary-500 h-1.5 rounded-full cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-white/65 mt-1.5 font-mono">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <button
                type="button"
                aria-label="播放模式"
                onClick={cyclePlayMode}
                className="p-2.5 rounded-full text-white/80 active:scale-90 transition-transform"
              >
                {playMode === 'single' ? (
                  <Repeat1 className="w-5 h-5 text-primary-400" />
                ) : playMode === 'shuffle' ? (
                  <Shuffle className="w-5 h-5 text-primary-400" />
                ) : (
                  <Repeat className="w-5 h-5" />
                )}
              </button>

              <button
                type="button"
                aria-label="上一曲"
                onClick={playPrev}
                className="p-3 rounded-full active:scale-90 transition-transform"
              >
                <SkipBack className="w-7 h-7 fill-white" />
              </button>

              <button
                type="button"
                aria-label={isPlaying ? '暂停' : '播放'}
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-xl active:scale-90 transition-transform"
              >
                {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 ml-1 fill-white" />}
              </button>

              <button
                type="button"
                aria-label="下一曲"
                onClick={playNext}
                className="p-3 rounded-full active:scale-90 transition-transform"
              >
                <SkipForward className="w-7 h-7 fill-white" />
              </button>

              <button
                type="button"
                aria-label="喜欢"
                onClick={() => toggleFavorite(currentTrack.id)}
                className="p-2.5 rounded-full active:scale-90 transition-transform"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favoriteIds.includes(currentTrack.id)
                      ? 'text-primary-400 fill-primary-400'
                      : 'text-white/80'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast */}
      {toast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/80 text-white text-xs font-medium shadow-lg backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  )
}
