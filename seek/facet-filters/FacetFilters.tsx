/*! Facet Filters · Motionmart · Seek pack · © 2026 Motionmart. No resale or redistribution. */
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createFacetFilters, type FacetFilters as Api, type FacetFiltersOptions } from './facet-filters';

export type FacetFiltersProps = Partial<FacetFiltersOptions> & {
  className?: string;
  /** Component color (hex). Default #ffd84a; ink color is picked automatically. */
  accent?: string;
};

/**
 * Facet Filters. Pass the same options as createFacetFilters(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const FacetFilters = forwardRef<Api | null, FacetFiltersProps>(function FacetFilters({ className, accent, ...options }, ref) {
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
    api.current = createFacetFilters(host.current!, opts as unknown as FacetFiltersOptions);
    return () => api.current?.destroy();
  }, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default FacetFilters;
