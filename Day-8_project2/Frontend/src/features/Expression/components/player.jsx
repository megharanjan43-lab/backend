import { useEffect, useRef, useState } from "react"
import { useSong } from "../../home/hooks/useSong"
import "./player.scss"

const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2]

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00"
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
}

export default function Player() {
  const audioRef = useRef(null)
  const { song, loading, playRequest } = useSong()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    if (!playRequest || !song?.url) return

    const audio = audioRef.current
    if (!audio) return

    audio.load()
    const playSong = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }

    playSong()
  }, [playRequest, song?.url])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      await audio.play()
      setIsPlaying(true)
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  const skipBy = (seconds) => {
    const audio = audioRef.current
    if (!audio) return
    const nextTime = Math.min(
      Math.max(audio.currentTime + seconds, 0),
      Number.isFinite(audio.duration) ? audio.duration : 0,
    )
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const changeSpeed = (nextSpeed) => {
    const numericSpeed = Number(nextSpeed)
    setSpeed(numericSpeed)
    if (audioRef.current) {
      audioRef.current.playbackRate = numericSpeed
    }
  }

  return (
    <section className="player" aria-label="Music player">
      <audio
        ref={audioRef}
        src={song?.url}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="player-art" aria-hidden="true">
        {song?.posterUrl ? (
          <img src={song.posterUrl} alt="" />
        ) : (
          <span>♪</span>
        )}
      </div>

      <div className="player-details">
        <div className="player-heading">
          <div>
            <p className="player-mood">{song?.mood || "Current mood"}</p>
            <h2>{song?.title || "Choose a song"}</h2>
          </div>
          {loading && <span className="player-loading">Loading</span>}
        </div>

        <input
          className="player-progress"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime}
          onChange={(event) => {
            const nextTime = Number(event.target.value)
            if (audioRef.current) audioRef.current.currentTime = nextTime
            setCurrentTime(nextTime)
          }}
          aria-label="Song progress"
          disabled={!song?.url}
        />

        <div className="player-time">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="player-controls">
          <button type="button" onClick={() => skipBy(-5)} disabled={!song?.url} aria-label="Back 5 seconds" title="Back 5 seconds">
            <span aria-hidden="true">‹</span><b>5</b>
          </button>

          <button className="player-play" type="button" onClick={togglePlayback} disabled={!song?.url || loading} aria-label={isPlaying ? "Pause" : "Play"} title={isPlaying ? "Pause" : "Play"}>
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
          </button>

          <button type="button" onClick={() => skipBy(5)} disabled={!song?.url} aria-label="Forward 5 seconds" title="Forward 5 seconds">
            <b>5</b><span aria-hidden="true">›</span>
          </button>

          <label className="player-speed">
            <span>Speed</span>
            <select value={speed} onChange={(event) => changeSpeed(event.target.value)} aria-label="Playback speed">
              {speeds.map((option) => (
                <option key={option} value={option}>{option}x</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </section>
  )
}
