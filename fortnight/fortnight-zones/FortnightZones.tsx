/*! Fortnight Zones · Motionmart · Fortnight pack · © 2026 Motionmart. No resale or redistribution. */
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createFortnightZones, type FortnightZones as Api, type FortnightZonesOptions } from './fortnight-zones';

export type FortnightZonesProps = Partial<FortnightZonesOptions> & {
  className?: string;
  /** Component color (hex). Default #cd3b1d; ink color is picked automatically. */
  accent?: string;
};

/**
 * Time zones. Pass the same options as createFortnightZones(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const FortnightZones = forwardRef<Api | null, FortnightZonesProps>(function FortnightZones({ className, accent, ...options }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const key = JSON.stringify(options, (_k, v) => (typeof v === 'function' ? undefined : v));
  useImperativeHandle(ref, () => api.current as Api, [key]);

  useEffect(() => {
    // callbacks forward to the latest props without re-creating the component
    const opts: Record<string, unknown> = { ...latest.current };
    for (const [k, v] of Object.entries(opts)) {
      if (typeof v === 'function') opts[k] = (...a: unknown[]) => (latest.current as Record<string, (...x: unknown[]) => unknown>)[k]?.(...a);
    }
    api.current = createFortnightZones(host.current!, opts as unknown as FortnightZonesOptions);
    return () => api.current?.destroy();
  }, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default FortnightZones;
