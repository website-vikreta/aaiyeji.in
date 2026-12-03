import { INITIAL_LANTERNS } from "./data/mosaicWeddingData";
import { NocturneInvite } from "./components/NocturneInvite";

export default function HomePage() {
  return <NocturneInvite initialLanterns={INITIAL_LANTERNS} />;
}
