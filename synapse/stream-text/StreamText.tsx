/*! Stream Text · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. */
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createStreamText, type StreamText as Api, type StreamTextOptions } from './stream-text';

export type StreamTextProps = StreamTextOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.stream(text)). */
export const StreamText = forwardRef<Api | null, StreamTextProps>(function StreamText({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useImperativeHandle(ref, () => api.current as Api, []);

  useEffect(() => {
    api.current = createStreamText(host.current!, props as StreamTextOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default StreamText;
