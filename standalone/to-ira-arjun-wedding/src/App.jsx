import WeddingNav from './components/WeddingNav';
import WeddingInvitation from './components/WeddingInvitation';
import BrideAndGroom from './components/BrideAndGroom';
import LoveStory from './components/LoveStory';
import WeddingCeremony from './components/WeddingCeremony';
import WeddingVenue from './components/WeddingVenue';
import FinalPromise from './components/FinalPromise';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <WeddingNav />
      <main>
        <WeddingInvitation />
        <BrideAndGroom />
        <LoveStory />
        <WeddingCeremony />
        <WeddingVenue />
      </main>
      <FinalPromise />
    </div>
  );
}
