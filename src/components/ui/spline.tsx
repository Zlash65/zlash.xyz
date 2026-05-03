import {
  Component,
  Suspense,
  lazy,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
  fallback?: ReactNode;
}

interface SplineErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  resetKey: string;
}

interface SplineErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<
  SplineErrorBoundaryProps,
  SplineErrorBoundaryState
> {
  state: SplineErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(previousProps: SplineErrorBoundaryProps) {
    if (this.state.hasError && previousProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.warn("Spline scene failed to load", error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

const SplineFallback = () => (
  <div className="flex h-full w-full items-center justify-center">
    <span
      className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-border/45 border-t-primary"
      aria-label="Loading 3D scene"
    />
  </div>
);

export function SplineScene({ scene, className, fallback }: SplineSceneProps) {
  return (
    <SplineErrorBoundary resetKey={scene} fallback={fallback}>
      <Suspense fallback={fallback ?? <SplineFallback />}>
        <Spline scene={scene} className={cn("h-full w-full", className)} />
      </Suspense>
    </SplineErrorBoundary>
  );
}
