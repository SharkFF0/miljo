import { ReactNode } from "react";

export default function Section({ children }: { children: ReactNode }) {
  return (
    <section className="px-6 py-16">
      {children}
    </section>
  );
}
