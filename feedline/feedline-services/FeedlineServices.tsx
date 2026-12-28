/*! Feedline Services · Motionmart · Feedline pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createFeedlineServices, type FeedlineServices as Api, type FeedlineServicesOptions } from './feedline-services';

export type FeedlineServicesProps = Partial<FeedlineServicesOptions> & {
  className?: string;
  /** Component color (hex). Default #e60aa8; ink color is picked automatically. */
  accent?: string;
};

/**
 * Services. Pass the same options as createFeedlineServices(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const FeedlineServices = forwardRef<Api | null, FeedlineServicesProps>(function FeedlineServices({ className, accent, ...options }, ref) {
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
    api.current = createFeedlineServices(host.current!, opts as unknown as FeedlineServicesOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default FeedlineServices;
