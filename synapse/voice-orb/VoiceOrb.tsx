/*! Voice Orb · Motionmart · Synapse pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createVoiceOrb, type VoiceOrb as Api, type VoiceOrbOptions } from './voice-orb';

export type VoiceOrbProps = VoiceOrbOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.startMic()). */
export const VoiceOrb = forwardRef<Api | null, VoiceOrbProps>(function VoiceOrb({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useLayoutEffect(() => {
    api.current = createVoiceOrb(host.current!, props as VoiceOrbOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useImperativeHandle(ref, () => api.current as Api, []);
  useEffect(() => {
    if (props.state) api.current?.setState(props.state);
  }, [props.state]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default VoiceOrb;
