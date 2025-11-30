import { MeshProvider } from "@meshsdk/react";
import { ReactNode } from "react";

interface MeshProviderWrapperProps {
  children: ReactNode;
}

export const MeshProviderWrapper = ({ children }: MeshProviderWrapperProps) => {
  return <MeshProvider>{children}</MeshProvider>;
};

