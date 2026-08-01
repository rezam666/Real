export const dynamic = "force-dynamic";

import Background from "@/components/Background";
import AmbientParticles from "@/components/AmbientParticles";
import VinylPlayer from "@/components/VinylPlayer";
import NowPlaying from "@/components/NowPlaying";
import PlayerControls from "@/components/PlayerControls";
import Playlist from "@/components/Playlist";
import IntroGate from "@/components/IntroGate";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <Background />
      <AmbientParticles />
      <IntroGate />

      <VinylPlayer />
      <NowPlaying />
      <PlayerControls />
      <Playlist />
    </main>
  );
}
