/*! Emoji Picker · Motionmart · Stanza pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createEmojiPicker, type EmojiPicker as Api, type EmojiPickerOptions } from './emoji-picker';

export type EmojiPickerProps = Partial<EmojiPickerOptions> & {
  className?: string;
  /** Component color (hex). Default #f0a0f0; ink color is picked automatically. */
  accent?: string;
};

/**
 * Emoji Picker. Pass the same options as createEmojiPicker(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const EmojiPicker = forwardRef<Api | null, EmojiPickerProps>(function EmojiPicker({ className, accent, ...options }, ref) {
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
    api.current = createEmojiPicker(host.current!, opts as unknown as EmojiPickerOptions);
    return () => api.current?.destroy();
  }, [key]);
  useImperativeHandle(ref, () => api.current as Api, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default EmojiPicker;
