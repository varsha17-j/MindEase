import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play, SkipBack, SkipForward, Upload, Trash2 } from 'lucide-react'
import { tracks, musicCategories } from '../data/music'

export default function MusicPage() {
  const audioRef = useRef(null)
  const fileInputRef = useRef(null)

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(1)
  const [uploadedTracks, setUploadedTracks] = useState([])

  const allTracks = [...tracks, ...uploadedTracks]

  const filteredTracks =
    selectedCategory === 'All'
      ? allTracks
      : allTracks.filter(
          (track) => track.category === selectedCategory
        )

  /* Load saved uploaded music */
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem('mindease-uploaded-music') || '[]'
    )

    setUploadedTracks(saved)
  }, [])

  /* Audio events */
  useEffect(() => {
    const audio = audioRef.current

    if (!audio) return

    const updateProgress = () => {
      if (audio.duration) {
        setProgress(
          (audio.currentTime / audio.duration) * 100
        )
      }
    }

    const ended = () => {
      setIsPlaying(false)
      setProgress(0)
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', ended)

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', ended)
    }
  }, [currentTrack])

  /* Volume */
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const playTrack = async (track) => {
    const audio = audioRef.current

    if (!audio) {
      console.error('Audio element not found')
      return
    }

    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        try {
          await audio.play()
          setIsPlaying(true)
        } catch (error) {
          console.error('Unable to play audio:', error)
          alert('Unable to play audio. Please check if the file exists and try again.')
        }
      }

      return
    }

    audio.pause()

    setCurrentTrack(track)
    setProgress(0)

    audio.src = track.audio

    // Wait for the audio to load
    audio.load()

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Unable to play audio:', error)
      setIsPlaying(false)
      alert(`Unable to play "${track.title}". Error: ${error.message}`)
    }
  }

  const playNext = () => {
    if (!currentTrack) return

    const index = allTracks.findIndex(
      (track) => track.id === currentTrack.id
    )

    const nextIndex =
      (index + 1) % allTracks.length

    playTrack(allTracks[nextIndex])
  }

  const playPrevious = () => {
    if (!currentTrack) return

    const index = allTracks.findIndex(
      (track) => track.id === currentTrack.id
    )

    const previousIndex =
      (index - 1 + allTracks.length) % allTracks.length

    playTrack(allTracks[previousIndex])
  }

  const changeProgress = (e) => {
    const audio = audioRef.current

    if (!audio || !audio.duration) return

    const value = Number(e.target.value)

    audio.currentTime =
      (value / 100) * audio.duration

    setProgress(value)
  }

  const handleUpload = (e) => {
    const files = Array.from(e.target.files || [])

    const audioFiles = files.filter((file) =>
      file.type.startsWith('audio/')
    )

    const newTracks = audioFiles.map((file) => ({
      id: `uploaded-${Date.now()}-${file.name}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      category: 'My Music',
      duration: 0,
      visual: 'bg-lavender',
      emoji: '🎵',
      audio: URL.createObjectURL(file),
      uploaded: true
    }))

    setUploadedTracks((previous) => {
      const updated = [...previous, ...newTracks]

      /*
       * Object URLs cannot reliably be saved in localStorage
       * for permanent use, so we only keep them during this session.
       */
      return updated
    })

    e.target.value = ''
  }

  const removeUploadedTrack = (id) => {
    const track = uploadedTracks.find(
      (item) => item.id === id
    )

    if (track?.audio) {
      URL.revokeObjectURL(track.audio)
    }

    if (currentTrack?.id === id) {
      audioRef.current?.pause()
      setCurrentTrack(null)
      setIsPlaying(false)
      setProgress(0)
    }

    setUploadedTracks((previous) =>
      previous.filter((item) => item.id !== id)
    )
  }

  const formatTime = (seconds) => {
    if (!seconds || Number.isNaN(seconds)) {
      return '0:00'
    }

    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)

    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 lg:px-8">

      {/* Hidden audio element */}
      <audio ref={audioRef} />

      {/* Header */}
      <div>
        <p className="text-sm font-medium text-[#668a77]">
          Your sound space
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Music
        </h1>

        <p className="mt-3 max-w-xl leading-7 text-muted">
          Choose a sound that matches the moment.
          Take a breath, slow down, and enjoy.
        </p>
      </div>

      {/* Categories */}
      <div className="mt-8 flex flex-wrap gap-2">
        {musicCategories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selectedCategory === category
                ? 'border-[#88b39e] bg-mint text-ink'
                : 'border-line bg-white text-muted hover:bg-canvas'
            }`}
          >
            {category}
          </button>
        ))}

        <button
          onClick={() => setSelectedCategory('My Music')}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            selectedCategory === 'My Music'
              ? 'border-[#88b39e] bg-mint text-ink'
              : 'border-line bg-white text-muted hover:bg-canvas'
          }`}
        >
          My Music
        </button>
      </div>

      {/* Track cards */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {filteredTracks.map((track) => {
          const active =
            currentTrack?.id === track.id

          return (
            <div
              key={track.id}
              className="rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1"
            >

              <div
                className={`grid h-32 place-items-center rounded-xl ${track.visual}`}
              >
                <span className="text-4xl">
                  {track.emoji}
                </span>
              </div>

              <div className="mt-4">

                <div className="flex items-start justify-between gap-3">

                  <div>
                    <h2 className="font-semibold">
                      {track.title}
                    </h2>

                    <p className="mt-1 text-sm text-muted">
                      {track.category}
                    </p>
                  </div>

                  {track.uploaded && (
                    <button
                      onClick={() =>
                        removeUploadedTrack(track.id)
                      }
                      className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-red-500"
                      title="Remove music"
                    >
                      <Trash2 size={17} />
                    </button>
                  )}

                </div>

                <div className="mt-4 flex items-center justify-between">

                  <span className="text-xs text-muted">
                    {track.duration
                      ? formatTime(track.duration)
                      : 'Uploaded'}
                  </span>

                  <button
                    onClick={() => playTrack(track)}
                    className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition hover:scale-105"
                    aria-label={
                      active && isPlaying
                        ? 'Pause'
                        : 'Play'
                    }
                  >
                    {active && isPlaying ? (
                      <Pause size={18} />
                    ) : (
                      <Play size={18} />
                    )}
                  </button>

                </div>

              </div>
            </div>
          )
        })}

      </section>

      {/* Empty state */}
      {filteredTracks.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-10 text-center">
          <Music2
            className="mx-auto text-muted"
            size={32}
          />

          <p className="mt-3 font-medium">
            No music here yet.
          </p>

          <p className="mt-1 text-sm text-muted">
            Upload your own music below.
          </p>
        </div>
      )}

      {/* Upload section */}
      <section className="mt-12 rounded-2xl border border-line bg-mint p-6 sm:p-8">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-sm font-medium text-[#668a77]">
              Your own collection
            </p>

            <h2 className="mt-1 text-xl font-semibold">
              Upload Your Music
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              Add your favorite calming music and listen to
              it directly inside MindEase.
            </p>

          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            <Upload size={18} />
            Upload Music
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            multiple
            onChange={handleUpload}
            className="hidden"
          />

        </div>

        <p className="mt-4 text-xs text-muted">
          Supported audio files: MP3, WAV, OGG and other browser-supported formats.
        </p>

      </section>

      {/* Current player */}
      {currentTrack && (
        <section className="sticky bottom-4 z-20 mt-8 rounded-2xl border border-line bg-white p-4 shadow-soft">

          <div className="flex items-center gap-4">

            <div className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-mint sm:grid">
              <Music2 size={20} />
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-semibold">
                {currentTrack.title}
              </p>

              <div className="mt-2 flex items-center gap-2">

                <span className="text-xs text-muted">
                  {formatTime(
                    audioRef.current?.currentTime || 0
                  )}
                </span>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={changeProgress}
                  className="w-full"
                />

                <span className="text-xs text-muted">
                  {formatTime(
                    audioRef.current?.duration ||
                    currentTrack.duration
                  )}
                </span>

              </div>

            </div>

            <button
              onClick={playPrevious}
              className="hidden rounded-lg p-2 hover:bg-canvas sm:block"
              title="Previous"
            >
              <SkipBack size={19} />
            </button>

            <button
              onClick={() => playTrack(currentTrack)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white"
            >
              {isPlaying ? (
                <Pause size={19} />
              ) : (
                <Play size={19} />
              )}
            </button>

            <button
              onClick={playNext}
              className="hidden rounded-lg p-2 hover:bg-canvas sm:block"
              title="Next"
            >
              <SkipForward size={19} />
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) =>
                setVolume(Number(e.target.value))
              }
              className="hidden w-20 lg:block"
              title="Volume"
            />

          </div>

        </section>
      )}

    </main>
  )
}