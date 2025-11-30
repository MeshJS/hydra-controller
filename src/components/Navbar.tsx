import { Button } from "@/components/ui/button";
import { Bell, Menu, Sun, Moon, History } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { MeshComponent } from "@/components/MeshComponent";

interface NavbarProps {
  onToggleSidebar: () => void;
  onToggleRightSidebar: () => void;
  rightSidebarOpen: boolean;
}

export const Navbar = ({ onToggleSidebar, onToggleRightSidebar, rightSidebarOpen }: NavbarProps) => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="border-b border-border/50 bg-card/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="text-foreground hover:bg-secondary/80 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <img 
              src={theme === "dark" ? "/logo-mesh-white-256x256.png" : "/logo-mesh-black-256x256.png"} 
              alt="Mesh Logo" 
              className="h-8 w-8 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">Hydra Controller</h1>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleRightSidebar}
            className={`text-foreground hover:bg-secondary/80 transition-colors ${rightSidebarOpen ? 'bg-secondary/50' : ''}`}
            title="Transaction History"
          >
            <History className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-foreground hover:bg-secondary/80 transition-colors relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-foreground/80 rounded-full border border-background" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-foreground hover:bg-secondary/80 transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <div className="ml-2 mesh-wallet-container">
            <MeshComponent isDark={theme === "dark"} label="Connect Wallet" />
          </div>
        </div>
      </div>
    </header>
  );
};
