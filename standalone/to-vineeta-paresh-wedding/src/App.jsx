import { useCallback, useEffect, useRef, useState } from 'react';
import GrandPremiere from './components/GrandPremiere';
import MainCharacters from './components/MainCharacters';
import BollywoodDialogues from './components/BollywoodDialogues';
import ShootingSchedule from './components/ShootingSchedule';
import VenueLocation from './components/VenueLocation';
import FinalCredits from './components/FinalCredits';
import MusicControl from './components/MusicControl';
import ContinuousRedCarpet from './components/ContinuousRedCarpet';
import SceneNav from './components/SceneNav';
import './App.css';

export default function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Browser blocked playback; user can use the floating toggle
      });
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.65;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  return (
    <div className="film-grain">
      {/* Single shared soundtrack instance — never restarts on scroll */}
      <audio
        ref={audioRef}
        src="/audio/deewangi-deewangi.mp3"
        loop
        preload="metadata"
      />

      <SceneNav />

      <main style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Single continuous animated red carpet spanning all 6 scenes */}
        <ContinuousRedCarpet />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <GrandPremiere onEnterPremiere={startMusic} />
          <MainCharacters />
          <BollywoodDialogues />
          <ShootingSchedule />
          <VenueLocation />
          <FinalCredits />
        </div>
      </main>

      <MusicControl isPlaying={isPlaying} onToggle={toggleMusic} />
    </div>
  );
}
