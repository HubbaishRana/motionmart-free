/*! Autosize Textarea · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createAutosizeTextarea, type AutosizeTextarea as Api, type AutosizeTextareaOptions } from './autosize-textarea';

export type AutosizeTextareaProps = Partial<AutosizeTextareaOptions> & {
  className?: string;
  /** Component color (hex). Default #f0a0f0; ink color is picked automatically. */
  accent?: string;
};

/**
 * Autosize Textarea. Pass the same options as createAutosizeTextarea(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const AutosizeTextarea = forwardRef<Api | null, AutosizeTextareaProps>(function AutosizeTextarea({ className, accent, ...options }, ref) {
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
    api.current = createAutosizeTextarea(host.current!, opts as unknown as AutosizeTextareaOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default AutosizeTextarea;
