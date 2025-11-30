import { useState, useRef, useEffect } from "react";
import { NodeCard } from "@/components/NodeCard";
import { BulkActionsPanel } from "@/components/BulkActionsPanel";
import { PerformanceChart } from "@/components/PerformanceChart";
import { Navbar } from "@/components/Navbar";
import { AppSidebar } from "@/components/AppSidebar";
import { RightSidebar } from "@/components/RightSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { toast } from "sonner";

interface Node {
  id: string;
  name: string;
  isActive: boolean;
  balance: number;
  transactions: number;
  url: string;
}

const initialNodes: Node[] = [
  { id: "1", name: "1", isActive: false, balance: 410.50, transactions: 1247, url: "" },
  { id: "2", name: "2", isActive: false, balance: 210.00, transactions: 856, url: "" },
];

const mockTransactions = [
  { id: "1", headId: "Hydra Head #1", type: "Deposit", amount: "50 ADA", time: "2h ago" },
  { id: "2", headId: "Hydra Head #2", type: "Deposit", amount: "50 ADA", time: "2h ago" },
  { id: "3", headId: "Hydra Head #3", type: "Deposit", amount: "20 ADA", time: "2h ago" },
  { id: "4", headId: "Hydra Head #3", type: "Deposit", amount: "50 ADA", time: "2h ago" },
];

const Index = () => {
  const isMobile = useIsMobile();
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(!isMobile);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const isTogglingRightRef = useRef(false);

  // Close sidebars on mobile when switching to mobile view
  useEffect(() => {
    if (isMobile) {
      setLeftSidebarOpen(false);
      setRightSidebarOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleLeftSidebar = () => {
    const newLeftState = !leftSidebarOpen;
    setLeftSidebarOpen(newLeftState);
    if (newLeftState) {
      setRightSidebarOpen(false); // Close right sidebar when opening left
    }
  };

  const handleLeftSidebarOpenChange = (open: boolean) => {
    // Don't interfere if we're programmatically toggling the right sidebar
    if (isTogglingRightRef.current) {
      isTogglingRightRef.current = false;
      return;
    }
    setLeftSidebarOpen(open);
    if (open) {
      setRightSidebarOpen(false); // Close right sidebar when opening left
    }
  };

  const handleToggleRightSidebar = () => {
    if (rightSidebarOpen) {
      setRightSidebarOpen(false);
    } else {
      if (!isMobile) {
        // Mark that we're programmatically closing the left sidebar (desktop only)
        isTogglingRightRef.current = true;
        setLeftSidebarOpen(false); // Close left sidebar when opening right
      }
      setRightSidebarOpen(true);
    }
  };

  const handleToggleStatus = (id: string) => {
    setNodes((prev) =>
      prev.map((node) =>
        node.id === id ? { ...node, isActive: !node.isActive } : node
      )
    );
    // Clear selection if the selected node is being disconnected
    if (selectedNodeId === id) {
      const node = nodes.find(n => n.id === id);
      if (node?.isActive) {
        // Node is being disconnected, clear selection
        setSelectedNodeId(null);
      }
    }
    toast.success("Node status updated");
  };

  const handleRemoveNode = (id: string) => {
    if (nodes.length <= 2) {
      toast.error("Minimum 2 nodes required");
      return;
    }
    setNodes((prev) => prev.filter((node) => node.id !== id));
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }
    toast.success("Node removed");
  };

  const handleAddNode = () => {
    const newNodeId = String(nodes.length + 1);
    const newNode: Node = {
      id: newNodeId,
      name: newNodeId,
      isActive: false,
      balance: 160.0,
      transactions: 0,
      url: "",
    };
    setNodes((prev) => [...prev, newNode]);
    toast.success("New node added");
  };

  const handleUpdateNodeUrl = (id: string, url: string) => {
    setNodes((prev) =>
      prev.map((node) => (node.id === id ? { ...node, url } : node))
    );
  };

  const handleSyncAll = () => {
    toast.success("Syncing all heads...");
  };

  const handleCloseHead = () => {
    toast.success("Closing head...");
  };

  const handleSubmitTransaction = () => {
    toast.success("Transaction submitted");
  };

  // Hydra function handlers for BulkActionsPanel
  const handleNewTx = (transaction: any) => {
    toast.success("New transaction submitted");
    console.log("NewTx:", transaction);
  };

  const handleRecover = (txhash: string) => {
    toast.success(`Recovering transaction: ${txhash}`);
    console.log("Recover:", txhash);
  };

  const handleDecommit = (transaction: any) => {
    toast.success("Transaction decommitted");
    console.log("Decommit:", transaction);
  };

  const handleClose = () => {
    toast.success("Head closed");
    console.log("Close");
  };

  const handleContest = () => {
    toast.success("Head contested");
    console.log("Contest");
  };

  const handleFanout = () => {
    toast.success("Fanout executed");
    console.log("Fanout");
  };

  const handleSideLoadSnapshot = (snapshot: any) => {
    toast.success("Snapshot loaded");
    console.log("SideLoadSnapshot:", snapshot);
  };

  const getMainPanelSize = () => {
    if (leftSidebarOpen && rightSidebarOpen) return 60;
    if (!leftSidebarOpen && !rightSidebarOpen) return 100;
    return 75;
  };

  const getLeftPanelSize = () => {
    if (leftSidebarOpen && rightSidebarOpen) return 15;
    if (leftSidebarOpen && !rightSidebarOpen) return 20;
    return 0;
  };

  const getRightPanelSize = () => {
    if (rightSidebarOpen && leftSidebarOpen) return 25;
    if (rightSidebarOpen && !leftSidebarOpen) return 30;
    return 0;
  };

  const totalHeadBalance = nodes.reduce((sum, node) => sum + node.balance, 0);

  // Mobile: use Sheet overlays, Desktop: use ResizablePanel
  if (isMobile) {
    return (
      <SidebarProvider open={false}>
        <div className="min-h-screen flex flex-col w-full bg-background">
          <Navbar 
            onToggleSidebar={handleToggleLeftSidebar}
            onToggleRightSidebar={handleToggleRightSidebar}
            rightSidebarOpen={rightSidebarOpen}
          />
          
          <main className="flex-1 p-4 overflow-auto">
            <div className="mb-6 pb-4 border-b border-border/50">
              <h2 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Dashboard</h2>
              <p className="text-xs text-muted-foreground">Monitor and manage your Hydra head operations</p>
              
              <div className="flex items-center gap-4 mt-4">
                <div className="text-left space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Balance</p>
                  <p className="text-xl font-bold text-foreground">{totalHeadBalance.toFixed(2)} <span className="text-sm text-muted-foreground">ADA</span></p>
                </div>
                <div className="text-left space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Txs</p>
                  <p className="text-xl font-bold text-foreground">{nodes.reduce((sum, node) => sum + node.transactions, 0).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-4">
              {nodes.map((node) => (
                <NodeCard
                  key={node.id}
                  {...node}
                  isSelected={selectedNodeId === node.id}
                  onToggleStatus={() => handleToggleStatus(node.id)}
                  onRemove={() => handleRemoveNode(node.id)}
                  onUpdateUrl={(url) => handleUpdateNodeUrl(node.id, url)}
                  onSelect={() => setSelectedNodeId(node.id)}
                  canRemove={nodes.length > 2}
                />
              ))}
            </div>

            <div className="mb-4">
              <BulkActionsPanel
                onAddNode={handleAddNode}
                onSyncAll={handleSyncAll}
                onCloseHead={handleCloseHead}
                onSubmitTransaction={handleSubmitTransaction}
                onNewTx={handleNewTx}
                onRecover={handleRecover}
                onDecommit={handleDecommit}
                onClose={handleClose}
                onContest={handleContest}
                onFanout={handleFanout}
                onSideLoadSnapshot={handleSideLoadSnapshot}
                selectedNodeId={selectedNodeId}
                selectedNodeName={nodes.find(n => n.id === selectedNodeId)?.name}
                selectedNodeIsActive={nodes.find(n => n.id === selectedNodeId)?.isActive}
              />
            </div>

            <div>
              <PerformanceChart />
            </div>
          </main>

          {/* Mobile Left Sidebar as Sheet */}
          <Sheet open={leftSidebarOpen} onOpenChange={setLeftSidebarOpen}>
            <SheetContent side="left" className="w-64 p-0">
              <AppSidebar />
            </SheetContent>
          </Sheet>

          {/* Mobile Right Sidebar as Sheet */}
          <Sheet open={rightSidebarOpen} onOpenChange={setRightSidebarOpen}>
            <SheetContent side="right" className="w-80 p-0">
              <RightSidebar 
                transactions={mockTransactions}
                onClose={handleToggleRightSidebar}
              />
            </SheetContent>
          </Sheet>
        </div>
      </SidebarProvider>
    );
  }

  // Desktop: use ResizablePanel layout
  return (
    <SidebarProvider open={leftSidebarOpen} onOpenChange={handleLeftSidebarOpenChange}>
      <div className="min-h-screen flex w-full bg-background">
        <ResizablePanelGroup 
          direction="horizontal"
          key={`sidebar-${leftSidebarOpen ? 'left' : ''}-${rightSidebarOpen ? 'right' : ''}`}
        >
          {leftSidebarOpen && (
            <>
              <ResizablePanel 
                defaultSize={getLeftPanelSize()} 
                minSize={12} 
                maxSize={20}
                className="animate-slide-in-left"
              >
                <AppSidebar />
              </ResizablePanel>
              <ResizableHandle className="w-1 bg-border/50 hover:bg-border transition-colors" />
            </>
          )}
          
          <ResizablePanel 
            defaultSize={getMainPanelSize()} 
            minSize={40}
            className="transition-all duration-300 ease-in-out"
          >
            <div className="flex flex-col h-full w-full">
              <Navbar 
                onToggleSidebar={handleToggleLeftSidebar}
                onToggleRightSidebar={handleToggleRightSidebar}
                rightSidebarOpen={rightSidebarOpen}
              />
              
              <main className="flex-1 p-6 overflow-auto">
                <div className="mb-8 flex items-start justify-between pb-4 border-b border-border/50">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Dashboard</h2>
                    <p className="text-sm text-muted-foreground">Monitor and manage your Hydra head operations</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Head Balance</p>
                      <p className="text-3xl font-bold text-foreground">{totalHeadBalance.toFixed(2)} <span className="text-lg text-muted-foreground">ADA</span></p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Transactions</p>
                      <p className="text-3xl font-bold text-foreground">{nodes.reduce((sum, node) => sum + node.transactions, 0).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
                  <div className="xl:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {nodes.map((node) => (
                        <NodeCard
                          key={node.id}
                          {...node}
                          isSelected={selectedNodeId === node.id}
                          onToggleStatus={() => handleToggleStatus(node.id)}
                          onRemove={() => handleRemoveNode(node.id)}
                          onUpdateUrl={(url) => handleUpdateNodeUrl(node.id, url)}
                          onSelect={() => setSelectedNodeId(node.id)}
                          canRemove={nodes.length > 2}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="xl:col-span-1">
                    <BulkActionsPanel
                      onAddNode={handleAddNode}
                      onSyncAll={handleSyncAll}
                      onCloseHead={handleCloseHead}
                      onSubmitTransaction={handleSubmitTransaction}
                      onNewTx={handleNewTx}
                      onRecover={handleRecover}
                      onDecommit={handleDecommit}
                      onClose={handleClose}
                      onContest={handleContest}
                      onFanout={handleFanout}
                      onSideLoadSnapshot={handleSideLoadSnapshot}
                      selectedNodeId={selectedNodeId}
                      selectedNodeName={nodes.find(n => n.id === selectedNodeId)?.name}
                      selectedNodeIsActive={nodes.find(n => n.id === selectedNodeId)?.isActive}
                    />
                  </div>
                </div>

                <div>
                  <PerformanceChart />
                </div>
              </main>
            </div>
          </ResizablePanel>
          
          {rightSidebarOpen ? (
            <>
              <ResizableHandle className="w-1 bg-border/50 hover:bg-border transition-colors" />
              <ResizablePanel 
                defaultSize={getRightPanelSize()} 
                minSize={20} 
                maxSize={30}
                className="animate-slide-in-right"
              >
                <RightSidebar 
                  transactions={mockTransactions}
                  onClose={handleToggleRightSidebar}
                />
              </ResizablePanel>
            </>
          ) : null}
        </ResizablePanelGroup>
      </div>
    </SidebarProvider>
  );
};

export default Index;
