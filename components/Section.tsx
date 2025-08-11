import { ReactNode } from "react";

export default function Section({
  id,
  title,
  children,
  className = ""
}: {
  id?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`container py-10 md:py-16 ${className}`}>
      {title ? <h2 className="h2 mb-6">{title}</h2> : null}
      {children}
    </section>
  );
}