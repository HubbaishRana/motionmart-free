/*! Pearl Rating · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createPearlRating, type PearlRating as Api, type PearlRatingOptions } from './pearl-rating';

export type PearlRatingProps = Partial<PearlRatingOptions> & {
  className?: string;
  /** Component color (hex). Default #9000ff; ink color is picked automatically. */
  accent?: string;
};

/**
 * Pearl Rating. Pass the same options as createPearlRating(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const PearlRating = forwardRef<Api | null, PearlRatingProps>(function PearlRating({ className, accent, ...options }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const key = JSON.stringify(options, (_k, v) => (typeof v === 'function' ? undefined : v));
  useLayoutEffect(() => {
    // callbacks forward to the latest props without re-creating the component
    const opts: Record<string, unknown> = { ...latest.current };
    for (const [k, v] of Object.entries(opts)) {
      if (typeof v === 'function') opts[k] = (...a: unknown[]) => (latest.current as Record<string, (...x: unknown[]) => unknown>)[k]?.(...a);
    }
    api.current = createPearlRating(host.current!, opts as unknown as PearlRatingOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default PearlRating;
