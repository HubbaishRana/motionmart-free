/*! Thinking Steps · Motionmart · Synapse pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createThinkingSteps, type ThinkingSteps as Api, type ThinkingStepsOptions } from './thinking-steps';

export type ThinkingStepsProps = ThinkingStepsOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.next()). */
export const ThinkingSteps = forwardRef<Api | null, ThinkingStepsProps>(function ThinkingSteps({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useLayoutEffect(() => {
    api.current = createThinkingSteps(host.current!, props as ThinkingStepsOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useImperativeHandle(ref, () => api.current as Api, []);
  useEffect(() => {
    if (props.current !== undefined) api.current?.setCurrent(props.current);
  }, [props.current]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default ThinkingSteps;
