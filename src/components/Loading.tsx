import { cn } from "@/lib/utils";

interface LoadingProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  text?: string;
  fullScreen?: boolean;
}

export const Loading = ({ 
  size = "md", 
  className,
  text,
  fullScreen = false 
}: LoadingProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
    xl: "w-40 h-40",
  };

  const content = (
    <div className={cn("flex flex-col items-center justify-center gap-4", className)}>
      <img
        src="/hydra.png"
        alt="Hydra Loading"
        className={cn("object-contain animate-spin", sizeClasses[size])}
        style={{
          animationDuration: "2s",
        }}
      />
      {text && (
        <p className="text-sm text-muted-foreground">{text}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        {content}
      </div>
    );
  }

  return content;
};

