/*! Split Flap · Motionmart · Kinetic Type pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createSplitFlap, type SplitFlap as Api, type SplitFlapOptions } from './split-flap';

export type SplitFlapProps = Partial<SplitFlapOptions> & {
  className?: string;
  /** Component color (hex). Default #ffcf5c; ink color is picked automatically. */
  accent?: string;
};

/**
 * Split Flap. Pass the same options as createSplitFlap(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const SplitFlap = forwardRef<Api | null, SplitFlapProps>(function SplitFlap({ className, accent, ...options }, ref) {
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
    api.current = createSplitFlap(host.current!, opts as unknown as SplitFlapOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default SplitFlap;
