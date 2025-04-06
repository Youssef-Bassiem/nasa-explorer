import { Navbar } from "./components/Navbar";
import { ApodSection } from "./components/ApodSection";
import { NewsSection } from "./components/NewsSection";
import { MarsRoverSection } from "./components/MarsRoverSection";
import { MissionsTimeline } from "./components/MissionsTimeline";
import { FavoritesSection } from "./components/FavoritesSection";
import { ThemeProvider } from "./components/ThemeProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLocalStorage } from "@uidotdev/usehooks";
const queryClient = new QueryClient();

function App() {
  const [items, setItems] = useLocalStorage(
    "spaceArr",
    JSON.parse(localStorage.getItem("spaceArr")) || [],
  );
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="mx-auto max-w-screen-lg space-y-12 px-4 py-8 sm:px-6 lg:px-8">
            <ApodSection items={items} setItems={setItems} />
            <NewsSection items={items} setItems={setItems} />
            <MarsRoverSection />
            <MissionsTimeline />
            <FavoritesSection items={items} setItems={setItems} />
          </main>
        </div>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
