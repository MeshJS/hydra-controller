import { Navbar } from "@/components/Navbar";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Database } from "lucide-react";

const UTXOVisualization = () => {
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);

  return (
    <SidebarProvider open={leftSidebarOpen} onOpenChange={setLeftSidebarOpen}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <Navbar
            onToggleSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)}
            onToggleRightSidebar={() => {}}
            rightSidebarOpen={false}
          />
          <main className="flex-1 overflow-auto">
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-6">
              <Card className="p-12 max-w-md w-full text-center bg-card border-border">
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 rounded-full bg-secondary/50">
                    <Database className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">UTXO Visualization</h2>
                    <p className="text-muted-foreground">Coming Soon</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      This feature is under development and will be available soon.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default UTXOVisualization;
