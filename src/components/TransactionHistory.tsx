import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Transaction {
  id: string;
  headId: string;
  type: string;
  amount: string;
  time: string;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export const TransactionHistory = ({ transactions }: TransactionHistoryProps) => {
  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-auto sm:flex-1 h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Heads</SelectItem>
            <SelectItem value="head1">Head #1</SelectItem>
            <SelectItem value="head2">Head #2</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="recent">
          <SelectTrigger className="w-full sm:w-auto sm:flex-1 h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recently Updated</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Transaction List */}
      <div className="space-y-2">
        {transactions.map((tx) => (
          <Card key={tx.id} className="p-3 bg-card/50 border-border/50 hover:bg-secondary/30 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-foreground truncate">{tx.headId}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-md bg-primary/10 text-primary font-medium whitespace-nowrap">
                    {tx.type}
                  </span>
                </div>
                <p className="text-sm font-semibold text-foreground">{tx.amount}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{tx.time}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
