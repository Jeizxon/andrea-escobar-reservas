import { HeroPortada } from "@/components/HeroPortada";
import { HeroVideoBanner } from "@/components/HeroVideoBanner";

export function App() {
  return (
    <main className="w-full overflow-x-clip">
      <HeroPortada />
      <HeroVideoBanner />
    </main>
  );
}

export default App;
