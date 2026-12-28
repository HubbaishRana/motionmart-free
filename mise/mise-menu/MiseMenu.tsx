/*! Mise Menu · Motionmart · Mise pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createMiseMenu, type MiseMenu as Api, type MiseMenuOptions } from './mise-menu';

export type MiseMenuProps = Partial<MiseMenuOptions> & {
  className?: string;
  /** Component color (hex). Default #9e2b3a; ink color is picked automatically. */
  accent?: string;
};

/**
 * Menu. Pass the same options as createMiseMenu(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const MiseMenu = forwardRef<Api | null, MiseMenuProps>(function MiseMenu({ className, accent, ...options }, ref) {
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
    api.current = createMiseMenu(host.current!, opts as unknown as MiseMenuOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default MiseMenu;
