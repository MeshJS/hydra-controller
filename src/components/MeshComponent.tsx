import { CardanoWallet } from "@meshsdk/react";
import "@meshsdk/react/styles.css";

interface MeshComponentProps {
  isDark?: boolean;
  label?: string;
}

export const MeshComponent = ({ isDark = false, label = "Connect Wallet" }: MeshComponentProps) => {
  return <CardanoWallet label={label} isDark={isDark} />;
};