import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "./ui/Button";
import { useTheme } from "./ThemeProvider";
import { Sheet, SheetContent, SheetTrigger } from "./ui/Sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between p-4 md:px-8">
        <h1 className="text-xl font-bold">NASA Explorer</h1>

        <div className="hidden items-center space-x-4 md:flex">
          <Button variant="ghost" as="a" href="#apod">
            APOD
          </Button>
          <Button variant="ghost" as="a" href="#news">
            News
          </Button>
          <Button variant="ghost" as="a" href="#mars">
            Mars
          </Button>
          <Button variant="ghost" as="a" href="#missions">
            Missions
          </Button>
          <Button variant="ghost" as="a" href="#favorites">
            Favorites
          </Button>
          <ThemeToggle />
        </div>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-2">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="h-screen" side="right">
              <div className="mt-8 flex flex-col space-y-4">
                <Button
                  variant="ghost"
                  as="a"
                  href="#apod"
                  onClick={() => setIsOpen(false)}
                >
                  APOD
                </Button>
                <Button
                  variant="ghost"
                  as="a"
                  href="#news"
                  onClick={() => setIsOpen(false)}
                >
                  News
                </Button>
                <Button
                  variant="ghost"
                  as="a"
                  href="#mars"
                  onClick={() => setIsOpen(false)}
                >
                  Mars
                </Button>
                <Button
                  variant="ghost"
                  as="a"
                  href="#missions"
                  onClick={() => setIsOpen(false)}
                >
                  Missions
                </Button>
                <Button
                  variant="ghost"
                  as="a"
                  href="#favorites"
                  onClick={() => setIsOpen(false)}
                >
                  Favorites
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
    </Button>
  );
}
