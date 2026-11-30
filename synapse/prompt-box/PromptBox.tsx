/*! Prompt Box · Motionmart · Synapse pack · © 2026 Motionmart. No resale or redistribution. */
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createPromptBox, type PromptBox as Api, type PromptBoxOptions } from './prompt-box';

export type PromptBoxProps = PromptBoxOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.setThinking(true)). */
export const PromptBox = forwardRef<Api | null, PromptBoxProps>(function PromptBox({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useImperativeHandle(ref, () => api.current as Api, []);

  useEffect(() => {
    api.current = createPromptBox(host.current!, props as PromptBoxOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default PromptBox;
