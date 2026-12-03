'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_ALBUM_DATA } from '../data/weddingData';

export default function PressPlayPlayer() {
  const tracks = WEDDING_ALBUM_DATA.playlist;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(18);
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  const currentTrack = tracks[currentIdx];

  const stopSynth = () => {
    oscsRef.current.forEach((o) => {
      try {
        o.stop();
        o.disconnect();
      } catch {
        // Ignore already stopped
      }
    });
    oscsRef.current = [];
  };

  const startSynth = (notes: [number, number, number], vol: number) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      stopSynth();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(Math.max(0.001, vol * 0.08), ctx.currentTime + 0.6);
      master.connect(ctx.destination);
      gainRef.current = master;

      const created: OscillatorNode[] = [];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        g.gain.setValueAtTime(i === 0 ? 0.45 : 0.25, ctx.currentTime);
        osc.connect(g);
        g.connect(master);
        osc.start();
        created.push(osc);
      });
      oscsRef.current = created;
    } catch {
      // AudioContext unavailable
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.6));
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      const effective = isMuted ? 0.0001 : Math.max(0.0001, volume * 0.08);
      gainRef.current.gain.setTargetAtTime(effective, audioCtxRef.current.currentTime, 0.12);
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      startSynth(currentTrack.notes, isMuted ? 0 : volume);
      setIsPlaying(true);
    }
  };

  const selectTrack = (idx: number) => {
    setCurrentIdx(idx);
    setProgress(0);
    if (isPlaying) {
      startSynth(tracks[idx].notes, isMuted ? 0 : volume);
    }
  };

  const handlePrev = () => selectTrack((currentIdx - 1 + tracks.length) % tracks.length);
  const handleNext = () => selectTrack((currentIdx + 1) % tracks.length);

  return (
    <section
      id="press-play"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#D8E4D2]/45 border-y border-[#A9B99C]/35"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-[#783F52]">
            Side A · Sample Soundtrack
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-5xl text-[#304D3C]">
            Press Play
          </h2>
          <p className="mt-2 font-hand text-xl text-[#783F52]">
            Interactive sample instrumental player — press play to spin the vinyl
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F8F1E8] border border-[#A9B99C]/45 p-6 sm:p-10 shadow-[0_24px_55px_-22px_rgba(48,77,60,0.18)]">
          {/* Left: Rotating Vinyl + Tonearm */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
              {/* Tonearm */}
              <motion.div
                animate={{ rotate: isPlaying ? 24 : 2 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top right' }}
                className="absolute -top-2 right-2 z-20 w-2 h-28 bg-[#783F52] rounded-full shadow-md"
              >
                <div className="w-4 h-4 -ml-1 rounded-full bg-[#304D3C] border-2 border-[#F8F1E8]" />
              </motion.div>

              {/* Spinning Vinyl Disc */}
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={
                  isPlaying
                    ? { duration: 7, repeat: Infinity, ease: 'linear' }
                    : { duration: 0.4 }
                }
                className="w-full h-full rounded-full vinyl-grooves shadow-xl flex items-center justify-center"
              >
                <div className="w-24 h-24 rounded-full bg-[#F5DDE2] border-4 border-[#783F52]/40 flex flex-col items-center justify-center text-center p-2">
                  <span className="font-sans text-[8px] tracking-[0.2em] uppercase text-[#783F52]">
                    {currentTrack.number}
                  </span>
                  <span className="font-heading italic text-xs text-[#304D3C] leading-tight mt-0.5">
                    Kiara &amp; Rohan
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#304D3C] mt-1" />
                </div>
              </motion.div>
            </div>

            {/* Animated Equalizer */}
            <div className="mt-6 flex items-end gap-1.5 h-6" aria-hidden="true">
              {[0.5, 0.9, 0.65, 1, 0.45].map((scale, i) => (
                <motion.span
                  key={i}
                  className="w-1 bg-[#783F52] rounded-full"
                  animate={
                    isPlaying
                      ? { height: ['6px', `${Math.round(scale * 22)}px`, '8px'] }
                      : { height: '6px' }
                  }
                  transition={
                    isPlaying
                      ? { duration: 0.6 + i * 0.12, repeat: Infinity, repeatType: 'reverse' }
                      : { duration: 0.3 }
                  }
                />
              ))}
            </div>
          </div>

          {/* Right: Now Playing, Controls & Playlist */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#783F52]">
                {isPlaying ? 'Now Playing' : 'Ready to Play'} · {currentTrack.mood}
              </p>
              <h3 className="mt-1 font-heading text-2xl sm:text-3xl text-[#304D3C]">
                {currentTrack.title}
              </h3>
              <p className="font-sans text-xs text-[#304D3C]/70 mt-0.5">
                {currentTrack.artist}
              </p>
            </div>

            {/* Progress Bar */}
            <div>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Track progress"
                className="w-full accent-[#783F52] cursor-pointer"
              />
              <div className="flex justify-between font-sans text-[11px] text-[#304D3C]/65 mt-1">
                <span>
                  {String(Math.floor(((progress / 100) * currentTrack.durationSec) / 60)).padStart(2, '0')}:
                  {String(Math.floor(((progress / 100) * currentTrack.durationSec) % 60)).padStart(2, '0')}
                </span>
                <span>{currentTrack.duration}</span>
              </div>
            </div>

            {/* Playback & Volume Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous track"
                  className="w-10 h-10 flex items-center justify-center border border-[#A9B99C] text-[#304D3C] hover:bg-[#D8E4D2] transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-12 h-12 flex items-center justify-center bg-[#783F52] text-[#F8F1E8] hover:bg-[#304D3C] transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next track"
                  className="w-10 h-10 flex items-center justify-center border border-[#A9B99C] text-[#304D3C] hover:bg-[#D8E4D2] transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="text-[#304D3C] hover:text-[#783F52]"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setIsMuted(false);
                    setVolume(Number(e.target.value));
                  }}
                  aria-label="Volume"
                  className="w-24 accent-[#304D3C] cursor-pointer"
                />
              </div>
            </div>

            {/* Tracklist */}
            <div className="border-t border-[#A9B99C]/40 pt-4 space-y-1.5">
              {tracks.map((track, idx) => {
                const active = idx === currentIdx;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors ${
                      active
                        ? 'bg-[#F5DDE2]/70 text-[#783F52] font-medium'
                        : 'hover:bg-[#D8E4D2]/40 text-[#304D3C]/85'
                    }`}
                  >
                    <span className="font-sans text-xs">
                      <span className="mr-3 opacity-60">{track.number}</span>
                      {track.title}
                    </span>
                    <span className="font-sans text-[11px] opacity-65">{track.duration}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
