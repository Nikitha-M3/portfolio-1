import { Component, type ReactNode, Suspense } from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';
import { useWebGL } from '../../hooks/useWebGL';
import { useIsMobile } from '../../hooks/useIsMobile';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface WebGLCanvasProps extends Omit<CanvasProps, 'children'> {
  children: ReactNode;
  fallback: ReactNode;
}

export function WebGLCanvas({ children, fallback, className, ...props }: WebGLCanvasProps) {
  const webglSupported = useWebGL();
  const isMobile = useIsMobile();

  if (!webglSupported) {
    return <>{fallback}</>;
  }

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
        className={className}
        {...props}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
