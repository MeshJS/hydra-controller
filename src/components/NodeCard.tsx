import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loading } from "@/components/Loading";
import { User, X } from "lucide-react";
import { useState } from "react";

interface NodeCardProps {
  id: string;
  name: string;
  isActive: boolean;
  balance: number;
  transactions: number;
  url: string;
  isSelected?: boolean;
  onToggleStatus: () => void;
  onRemove: () => void;
  onUpdateUrl: (url: string) => void;
  onSelect: () => void;
  onCommit?: () => void;
  onCommitWithKeys?: (keys: string) => void;
  onInit?: () => void;
  onAbort?: () => void;
  canRemove: boolean;
}

export const NodeCard = ({
  id,
  name,
  isActive,
  balance,
  transactions,
  url,
  isSelected = false,
  onToggleStatus,
  onRemove,
  onUpdateUrl,
  onSelect,
  onCommit,
  onCommitWithKeys,
  onInit,
  onAbort,
  canRemove,
}: NodeCardProps) => {
  type CommitView = 'init' | 'commit-buttons' | 'commit-amount' | 'keys-input' | 'init-abort' | 'close-fanout';
  const [commitView, setCommitView] = useState<CommitView>('init');
  const [cliKeys, setCliKeys] = useState("");
  const [commitAmount, setCommitAmount] = useState("");
  const [commitType, setCommitType] = useState<'standard' | 'cli'>('standard');
  const [loadingButton, setLoadingButton] = useState<string | null>(null);

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger selection if clicking on buttons or inputs
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('input') ||
      target.closest('label')
    ) {
      return;
    }
    // Only allow selection if node is connected
    if (!isActive) {
      return;
    }
    onSelect();
  };

  return (
    <Card 
      className={`relative p-6 bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300 shadow-sm ${
        isActive 
          ? 'hover:border-border hover:shadow-md cursor-pointer' 
          : 'cursor-not-allowed opacity-60'
      } ${
        isSelected && isActive ? 'ring-2 ring-foreground/20 border-foreground/30 shadow-lg' : ''
      }`}
      onClick={handleCardClick}
    >
      {canRemove && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-6 w-6 text-muted-foreground hover:text-foreground"
          onClick={onRemove}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
      
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-secondary/80 flex items-center justify-center border border-border/50 shadow-sm">
          <User className="h-5 w-5 text-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground">Node {id}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div
              className={`w-2 h-2 rounded-full ${
                isActive ? "bg-success" : "bg-inactive"
              }`}
            />
            <span
              className={`text-sm ${
                isActive ? "text-success" : "text-inactive"
              }`}
            >
              {isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Total UTXO Balance</span>
          <span className="text-foreground font-medium">{balance.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Total Transactions</span>
          <span className="text-foreground font-medium">{transactions}</span>
        </div>
      </div>

      <div className="mb-4">
        {!isActive && (
          <Label htmlFor={`url-${name}`} className="text-sm text-muted-foreground mb-1.5 block">
            Node URL
          </Label>
        )}
        <div className="flex gap-2">
          {!isActive && (
            <Input
              id={`url-${name}`}
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => onUpdateUrl(e.target.value)}
              className="flex-1"
            />
          )}
          <Button
            variant="secondary"
            size="sm"
            className={isActive ? "w-full" : ""}
            disabled={loadingButton === 'connect'}
            onClick={async (e) => {
              e.stopPropagation();
              setLoadingButton('connect');
              try {
                await new Promise(resolve => setTimeout(resolve, 500)); // Simulate async operation
                onToggleStatus();
                if (!isActive) {
                  // When connecting, reset to init view
                  setCommitView('init');
                }
              } finally {
                setLoadingButton(null);
              }
            }}
          >
            {loadingButton === 'connect' ? (
              <Loading size="sm" className="w-4 h-4" />
            ) : (
              isActive ? "Disconnect" : "Connect"
            )}
          </Button>
        </div>
      </div>

      {isActive && (
        <div className="space-y-2">
          {commitView === 'init' && (
            <div className="flex gap-2">
              <Button 
                variant="default" 
                className="flex-1"
                disabled={loadingButton === 'init'}
                onClick={async (e) => {
                  e.stopPropagation();
                  setLoadingButton('init');
                  try {
                    await new Promise(resolve => setTimeout(resolve, 500));
                    onInit?.();
                    setCommitView('commit-buttons');
                  } finally {
                    setLoadingButton(null);
                  }
                }}
              >
                {loadingButton === 'init' ? <Loading size="sm" className="w-4 h-4" /> : "Init"}
              </Button>
            </div>
          )}

          {commitView === 'commit-buttons' && (
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setCommitType('standard');
                  setCommitView('commit-amount');
                }}
              >
                Commit
              </Button>
              <Button 
                variant="secondary" 
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setCommitType('cli');
                  setCommitView('keys-input');
                }}
              >
                Commit with keys
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  onAbort?.();
                  setCommitView('init');
                  setCliKeys("");
                  setCommitAmount("");
                }}
              >
                Abort
              </Button>
            </div>
          )}

          {commitView === 'commit-amount' && (
            <div className="space-y-2">
              <Label htmlFor={`commit-amount-${name}`} className="text-sm text-muted-foreground">
                Amount (ADA)
              </Label>
              <div className="relative">
                <Input
                  id={`commit-amount-${name}`}
                  type="number"
                  step="0.1"
                  min="0"
                  placeholder="Enter amount in ADA"
                  value={commitAmount}
                  onChange={(e) => {
                    e.stopPropagation();
                    setCommitAmount(e.target.value);
                  }}
                  className="w-full pr-12 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  ADA
                </span>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="default" 
                  className="flex-1"
                  disabled={loadingButton === 'commit' || !commitAmount.trim() || parseFloat(commitAmount) <= 0}
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (commitAmount.trim() && parseFloat(commitAmount) > 0) {
                      setLoadingButton('commit');
                      try {
                        await new Promise(resolve => setTimeout(resolve, 500));
                        onCommit?.();
                        setCommitView('init');
                        setCommitAmount("");
                      } finally {
                        setLoadingButton(null);
                      }
                    }
                  }}
                >
                  {loadingButton === 'commit' ? <Loading size="sm" className="w-4 h-4" /> : "Submit Commit"}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCommitView('commit-buttons');
                    setCommitAmount("");
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          )}

          {commitView === 'keys-input' && (
            <div className="space-y-2">
              <Label htmlFor={`cli-keys-${name}`} className="text-sm text-muted-foreground">
                CLI Keys
              </Label>
              <Input
                id={`cli-keys-${name}`}
                type="text"
                placeholder="Enter CLI keys"
                value={cliKeys}
                onChange={(e) => {
                  e.stopPropagation();
                  setCliKeys(e.target.value);
                }}
                className="w-full"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && cliKeys.trim()) {
                    e.stopPropagation();
                    setCommitView('commit-amount');
                  }
                }}
              />
              <div className="flex gap-2">
                <Button 
                  variant="default" 
                  className="flex-1"
                  disabled={!cliKeys.trim()}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (cliKeys.trim()) {
                      setCommitView('commit-amount');
                    }
                  }}
                >
                  Next
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCommitView('commit-buttons');
                    setCliKeys("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {commitView === 'init-abort' && (
            <div className="flex gap-2">
              <Button 
                variant="default" 
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  onInit?.();
                  setCommitView('close-fanout');
                }}
              >
                Init
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  onAbort?.();
                  setCommitView('init');
                  setCliKeys("");
                }}
              >
                Abort
              </Button>
            </div>
          )}

          {commitView === 'close-fanout' && (
            <div className="flex gap-2">
              <Button 
                variant="default" 
                className="flex-1"
                disabled
                onClick={(e) => {
                  e.stopPropagation();
                  // Non-reactive for now
                }}
              >
                Close
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                disabled
                onClick={(e) => {
                  e.stopPropagation();
                  // Non-reactive for now
                }}
              >
                Fanout
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};
