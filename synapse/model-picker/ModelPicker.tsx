/*! Model Picker · Motionmart · Synapse pack · © 2026 Motionmart. MIT License. */
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { accentStyle, createModelPicker, type ModelPicker as Api, type ModelPickerOptions } from './model-picker';

export type ModelPickerProps = ModelPickerOptions & {
  className?: string;
  /** Component color (hex). Default is iris violet #9d8cff; ink color is picked automatically. */
  accent?: string;
};

/** Use a ref to reach the API (e.g. ref.current.open()). */
export const ModelPicker = forwardRef<Api | null, ModelPickerProps>(function ModelPicker({ className, accent, ...props }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  useLayoutEffect(() => {
    api.current = createModelPicker(host.current!, props as ModelPickerOptions);
    return () => api.current?.destroy();
    // created once; live props are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useImperativeHandle(ref, () => api.current as Api, []);
  useEffect(() => {
    if (props.value) api.current?.setValue(props.value);
  }, [props.value]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default ModelPicker;
