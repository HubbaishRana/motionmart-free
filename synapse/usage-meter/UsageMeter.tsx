/*! Usage Meter · Motionmart · Synapse pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createUsageMeter, type UsageMeter as Api, type UsageMeterOptions } from './usage-meter';

export type UsageMeterProps = UsageMeterOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.set(used)). */
export const UsageMeter = forwardRef<Api | null, UsageMeterProps>(function UsageMeter({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useLayoutEffect(() => {
    api.current = createUsageMeter(host.current!, props as UsageMeterOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useImperativeHandle(ref, () => api.current as Api, []);
  useEffect(() => {
    api.current?.set(props.used, props.total);
  }, [props.used, props.total]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default UsageMeter;
