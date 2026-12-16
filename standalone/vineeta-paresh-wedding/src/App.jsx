import GrandPremiere from './components/GrandPremiere';
import MainCharacters from './components/MainCharacters';
import BollywoodDialogues from './components/BollywoodDialogues';
import ShootingSchedule from './components/ShootingSchedule';
import VenueLocation from './components/VenueLocation';
import FinalCredits from './components/FinalCredits';
import ContinuousRedCarpet from './components/ContinuousRedCarpet';
import SceneNav from './components/SceneNav';
import './App.css';

export default function App() {
  return (
    <div className="film-grain">
      <SceneNav />

      <main style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Single continuous animated red carpet spanning all 6 scenes */}
        <ContinuousRedCarpet />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <GrandPremiere />
          <MainCharacters />
          <BollywoodDialogues />
          <ShootingSchedule />
          <VenueLocation />
          <FinalCredits />
        </div>
      </main>
    </div>
  );
}
