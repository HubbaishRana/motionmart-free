/*! Goo Menu · Motionmart · Goo pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createGooMenu, type GooMenu as Api, type GooMenuOptions } from './goo-menu';

export type GooMenuProps = Partial<GooMenuOptions> & {
  className?: string;
  /** Component color (hex). Default #b26bff; ink color is picked automatically. */
  accent?: string;
};

/**
 * Goo Menu. Pass the same options as createGooMenu(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const GooMenu = forwardRef<Api | null, GooMenuProps>(function GooMenu({ className, accent, ...options }, ref) {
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
    api.current = createGooMenu(host.current!, opts as unknown as GooMenuOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default GooMenu;
