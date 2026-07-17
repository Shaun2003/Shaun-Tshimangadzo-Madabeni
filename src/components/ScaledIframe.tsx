import { useState, useEffect, useRef } from 'react';
import { RefreshCw, Monitor, Sparkles } from 'lucide-react';

interface ScaledIframeProps {
  src: string;
  title: string;
  mode: 'desktop' | 'mobile';
  reloadKey?: number;
}

export default function ScaledIframe({ src, title, mode, reloadKey = 0 }: ScaledIframeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const [isIntersected, setIsIntersected] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const dimensions = mode === 'mobile' 
    ? { width: 375, height: 667 } 
    : { width: 1280, height: 800 };

  // Use IntersectionObserver to lazy-load the iframe when it gets close to the viewport
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersected(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' } // Start loading 200px before it scrolls into view
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Compute scale factor to fit exactly inside parent container
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleResize = () => {
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      if (!containerWidth || !containerHeight) return;

      const scaleX = containerWidth / dimensions.width;
      const scaleY = containerHeight / dimensions.height;
      
      // We want to fit the entire preview without scrollbars, so take the minimum of both scaling ratios
      const targetScale = Math.min(scaleX, scaleY);
      setScale(targetScale || 0.3);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [dimensions.width, dimensions.height, isIntersected]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex items-center justify-center overflow-hidden bg-slate-950 relative select-none"
    >
      {/* Loading Placeholder skeleton while not intersected or not fully loaded */}
      {(!isIntersected || !isLoaded) && (
        <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-center p-4 z-10">
          <div className="relative mb-3">
            <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-md animate-pulse" />
            <RefreshCw className="h-6 w-6 text-blue-500/60 animate-spin relative" />
          </div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            Synthesizing Workspace Preview...
          </span>
        </div>
      )}

      {/* Render iframe only if element has intersected viewport */}
      {isIntersected && (
        <div 
          style={{
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            flexShrink: 0,
          }}
          className="relative transition-transform duration-300 shadow-2xl rounded-sm overflow-hidden"
        >
          <iframe
            key={`${src}-${reloadKey}`}
            src={src}
            title={title}
            style={{ width: '100%', height: '100%' }}
            className={`border-none bg-slate-950 transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setIsLoaded(true)}
          />
        </div>
      )}
    </div>
  );
}
