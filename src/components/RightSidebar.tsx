import { TransactionHistory } from "@/components/TransactionHistory";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RightSidebarProps {
  transactions: Array<{
    id: string;
    headId: string;
    type: string;
    amount: string;
    time: string;
  }>;
  onClose: () => void;
}

export function RightSidebar({ transactions, onClose }: RightSidebarProps) {
  return (
    <div className="h-full flex flex-col bg-card/95 backdrop-blur-sm">
      <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-border/50 bg-card/95 backdrop-blur-sm">
        <div>
          <h3 className="font-semibold text-foreground text-base">Transaction History</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Recent activity</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-9 w-9 hover:bg-secondary/80"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="p-4">
          <TransactionHistory transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
