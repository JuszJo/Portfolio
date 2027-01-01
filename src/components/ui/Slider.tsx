
import type { ReactNode } from "react";

type SliderProps = {
  label: string;
  children: ReactNode;
  rows?: 1 | 2;
};

export default function Slider({ children, rows = 1 }: SliderProps) {
  const items = Array.isArray(children) ? children : [children];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.slice(0, rows === 2 ? 6 : 3)}
    </div>
  );
}
