import { ReactNode } from "react";

export default function GlassCard({
  title,
  children
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="card-glass">
      {title ? (
        <div className="text-white font-semibold text-lg mb-2">{title}</div>
      ) : null}
      <div>{children}</div>
    </div>
  );
}