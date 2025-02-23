import {ModeToggle} from "./mode-toggle";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <div className="font-semibold text-xl">
            Medipedia
          </div>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
} 