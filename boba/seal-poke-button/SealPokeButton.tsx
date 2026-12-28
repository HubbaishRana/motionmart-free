/*! Seal Poke Button · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createSealPokeButton, type SealPokeButton as Api, type SealPokeButtonOptions } from './seal-poke-button';

export type SealPokeButtonProps = Partial<SealPokeButtonOptions> & {
  className?: string;
  /** Component color (hex). Default #9000ff; ink color is picked automatically. */
  accent?: string;
};

/**
 * Seal Poke Button. Pass the same options as createSealPokeButton(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const SealPokeButton = forwardRef<Api | null, SealPokeButtonProps>(function SealPokeButton({ className, accent, ...options }, ref) {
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
    api.current = createSealPokeButton(host.current!, opts as unknown as SealPokeButtonOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default SealPokeButton;
