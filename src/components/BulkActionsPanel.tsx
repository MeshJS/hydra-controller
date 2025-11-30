import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loading } from "@/components/Loading";
import { 
  Plus, 
  Send, 
  RefreshCw, 
  XCircle, 
  FileText,
  RotateCcw,
  Trash2,
  AlertCircle,
  Network,
  Upload,
  Zap
} from "lucide-react";
import { useState } from "react";

// Type definitions for Hydra functions
type HydraTransaction = any; // Replace with actual type
type InitialSnapshot = any; // Replace with actual type
type ConfirmedSnapshot = any; // Replace with actual type

interface BulkActionsPanelProps {
  onAddNode: () => void;
  onSyncAll: () => void;
  onCloseHead: () => void;
  onSubmitTransaction: () => void;
  // New Hydra function handlers
  onNewTx?: (transaction: HydraTransaction) => void;
  onRecover?: (txhash: string) => void;
  onDecommit?: (transaction: HydraTransaction) => void;
  onClose?: () => void;
  onContest?: () => void;
  onFanout?: () => void;
  onSideLoadSnapshot?: (snapshot: InitialSnapshot | ConfirmedSnapshot) => void;
  // Selected node info
  selectedNodeId?: string | null;
  selectedNodeName?: string;
  selectedNodeIsActive?: boolean;
}

export const BulkActionsPanel = ({
  onAddNode,
  onSyncAll,
  onCloseHead,
  onSubmitTransaction,
  onNewTx,
  onRecover,
  onDecommit,
  onClose,
  onContest,
  onFanout,
  onSideLoadSnapshot,
  selectedNodeId,
  selectedNodeName,
  selectedNodeIsActive = false,
}: BulkActionsPanelProps) => {
  const [newTxAmount, setNewTxAmount] = useState("");
  const [recoverHash, setRecoverHash] = useState("");
  const [decommitAmount, setDecommitAmount] = useState("");
  const [snapshotData, setSnapshotData] = useState("");
  const [showDecommitInput, setShowDecommitInput] = useState(false);
  const [loadingButton, setLoadingButton] = useState<string | null>(null);

  const handleNewTx = async () => {
    if (newTxAmount.trim() && onNewTx) {
      const amount = parseFloat(newTxAmount);
      if (!isNaN(amount) && amount > 0) {
        setLoadingButton('newTx');
        try {
          await new Promise(resolve => setTimeout(resolve, 800));
          const transaction = {
            tag: "NewTx",
            transaction: {
              amount: amount,
              currency: "ADA"
            }
          };
          onNewTx(transaction);
          setNewTxAmount("");
        } finally {
          setLoadingButton(null);
        }
      }
    }
  };

  const handleRecover = async () => {
    if (recoverHash.trim() && onRecover) {
      setLoadingButton('recover');
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        onRecover(recoverHash);
        setRecoverHash("");
      } finally {
        setLoadingButton(null);
      }
    }
  };

  const handleDecommit = async () => {
    if (decommitAmount.trim() && onDecommit) {
      const amount = parseFloat(decommitAmount);
      if (!isNaN(amount) && amount > 0) {
        setLoadingButton('decommit');
        try {
          await new Promise(resolve => setTimeout(resolve, 800));
          const transaction = {
            tag: "Decommit",
            transaction: {
              amount: amount,
              currency: "ADA"
            }
          };
          onDecommit(transaction);
          setDecommitAmount("");
          setShowDecommitInput(false);
        } finally {
          setLoadingButton(null);
        }
      }
    }
  };

  const handleSideLoadSnapshot = () => {
    if (snapshotData.trim() && onSideLoadSnapshot) {
      try {
        const snapshot = JSON.parse(snapshotData);
        onSideLoadSnapshot(snapshot);
        setSnapshotData("");
      } catch (e) {
        console.error("Invalid snapshot JSON", e);
      }
    }
  };

  const isNodeSelected = selectedNodeId !== null && selectedNodeId !== undefined;
  const canControl = isNodeSelected && selectedNodeIsActive;

  return (
    <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50 shadow-sm">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground mb-1">Head Controller</h3>
        {canControl ? (
          <p className="text-xs text-muted-foreground">
            Controlling: <span className="text-foreground font-medium">{selectedNodeName || `Node ${selectedNodeId}`}</span>
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            {isNodeSelected ? "Connect the selected node to control" : "Select a node to control"}
          </p>
        )}
      </div>
      
      {/* Always show Add Node button */}
      <div className="mb-4 pb-4 border-b border-border/50">
        <Button 
          size="sm"
          className="w-full h-9 text-xs" 
          onClick={onAddNode}
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Add New Node
        </Button>
      </div>

      {!canControl ? (
        <div className="py-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="p-4 rounded-full bg-secondary/50 border border-border/50">
              <Network className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <p className="text-sm font-medium text-foreground mb-2">
            {isNodeSelected ? "Node Not Connected" : "No Node Selected"}
          </p>
          <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
            {isNodeSelected
              ? "Please connect the selected node to control the Hydra head operations"
              : "Click on a node card to select it, then connect it to start controlling the Hydra head"}
          </p>
        </div>
      ) : (
        <>
          <Tabs defaultValue="transactions" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-4 h-8">
          <TabsTrigger value="transactions" className="text-xs px-2">
            <FileText className="h-3 w-3 mr-1" />
            <span className="hidden sm:inline">Tx</span>
          </TabsTrigger>
          <TabsTrigger value="recovery" className="text-xs px-2">
            <RotateCcw className="h-3 w-3 mr-1" />
            <span className="hidden sm:inline">Recover</span>
          </TabsTrigger>
          <TabsTrigger value="head" className="text-xs px-2">
            <Network className="h-3 w-3 mr-1" />
            <span className="hidden sm:inline">Head</span>
          </TabsTrigger>
          <TabsTrigger value="snapshot" className="text-xs px-2">
            <Upload className="h-3 w-3 mr-1" />
            <span className="hidden sm:inline">Snapshot</span>
          </TabsTrigger>
        </TabsList>

        {/* Transactions Tab */}
        <TabsContent value="transactions" className="space-y-3 mt-0">
          <div className="space-y-2">
            <Label htmlFor="new-tx-amount" className="text-xs text-muted-foreground">
              Amount (ADA)
            </Label>
            <div className="relative">
              <Input
                id="new-tx-amount"
                type="number"
                step="0.1"
                min="0"
                placeholder="Enter amount in ADA"
                value={newTxAmount}
                onChange={(e) => setNewTxAmount(e.target.value)}
                className="h-9 text-xs pr-12 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                ADA
              </span>
            </div>
            <Button
              size="sm"
              className="w-full h-8 text-xs"
              onClick={handleNewTx}
              disabled={loadingButton === 'newTx' || !selectedNodeId || !newTxAmount.trim() || parseFloat(newTxAmount) <= 0}
            >
              {loadingButton === 'newTx' ? (
                <Loading size="sm" className="w-3 h-3 mr-1.5" />
              ) : (
                <Zap className="h-3 w-3 mr-1.5" />
              )}
              Submit New Tx
            </Button>
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            {!showDecommitInput ? (
              <Button
                size="sm"
                variant="outline"
                className="w-full h-8 text-xs"
                onClick={() => setShowDecommitInput(true)}
                disabled={!selectedNodeId}
              >
                <Trash2 className="h-3 w-3 mr-1.5" />
                Decommit
              </Button>
            ) : (
              <>
                <Label htmlFor="decommit-amount" className="text-xs text-muted-foreground">
                  Amount (ADA)
                </Label>
                <div className="relative">
                  <Input
                    id="decommit-amount"
                    type="number"
                    step="0.1"
                    min="0"
                    placeholder="Enter amount in ADA"
                    value={decommitAmount}
                    onChange={(e) => setDecommitAmount(e.target.value)}
                    className="h-9 text-xs pr-12 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    ADA
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="default"
                    className="flex-1 h-8 text-xs"
                    onClick={handleDecommit}
                    disabled={loadingButton === 'decommit' || !selectedNodeId || !decommitAmount.trim() || parseFloat(decommitAmount) <= 0}
                  >
                    {loadingButton === 'decommit' ? (
                      <Loading size="sm" className="w-3 h-3 mr-1.5" />
                    ) : (
                      <Trash2 className="h-3 w-3 mr-1.5" />
                    )}
                    Submit Decommit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 text-xs"
                    onClick={() => {
                      setShowDecommitInput(false);
                      setDecommitAmount("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            )}
          </div>
        </TabsContent>

        {/* Recovery Tab */}
        <TabsContent value="recovery" className="space-y-3 mt-0">
          <div className="space-y-2">
            <Label htmlFor="recover-hash" className="text-xs text-muted-foreground">
              Transaction Hash
            </Label>
            <Input
              id="recover-hash"
              placeholder="Enter transaction hash to recover"
              value={recoverHash}
              onChange={(e) => setRecoverHash(e.target.value)}
              className="h-9 text-xs font-mono"
            />
            <Button
              size="sm"
              className="w-full h-8 text-xs"
              onClick={handleRecover}
              disabled={loadingButton === 'recover' || !selectedNodeId || !recoverHash.trim()}
            >
              {loadingButton === 'recover' ? (
                <Loading size="sm" className="w-3 h-3 mr-1.5" />
              ) : (
                <RotateCcw className="h-3 w-3 mr-1.5" />
              )}
              Recover Transaction
            </Button>
          </div>
        </TabsContent>

        {/* Head Management Tab */}
        <TabsContent value="head" className="space-y-2 mt-0">
          <Button
            size="sm"
            variant="default"
            className="w-full h-9 text-xs"
            onClick={() => onClose?.()}
            disabled={!selectedNodeId}
          >
            <XCircle className="h-3.5 w-3.5 mr-1.5" />
            Close Head
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="w-full h-9 text-xs"
            onClick={() => onContest?.()}
            disabled={!selectedNodeId}
          >
            <AlertCircle className="h-3.5 w-3.5 mr-1.5" />
            Contest
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className="w-full h-9 text-xs"
            onClick={() => onFanout?.()}
            disabled={!selectedNodeId}
          >
            <Network className="h-3.5 w-3.5 mr-1.5" />
            Fanout
          </Button>
        </TabsContent>

        {/* Snapshot Tab */}
        <TabsContent value="snapshot" className="space-y-3 mt-0">
          <div className="space-y-2">
            <Label htmlFor="snapshot" className="text-xs text-muted-foreground">
              Snapshot Data
            </Label>
            <Textarea
              id="snapshot"
              placeholder='{"tag": "SideLoadSnapshot", "snapshot": {...}}'
              value={snapshotData}
              onChange={(e) => setSnapshotData(e.target.value)}
              className="min-h-[100px] text-xs font-mono"
            />
            <Button
              size="sm"
              className="w-full h-8 text-xs"
              onClick={handleSideLoadSnapshot}
              disabled={!selectedNodeId || !snapshotData.trim()}
            >
              <Upload className="h-3 w-3 mr-1.5" />
              Load Snapshot
            </Button>
          </div>
        </TabsContent>
          </Tabs>
        </>
      )}
    </Card>
  );
};
