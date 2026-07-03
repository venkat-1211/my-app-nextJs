import Image from "next/image";

export default function AboutLayout({ children }) {
  return (
    <section>
        <h1>header</h1>
        {children}
        <h1>footer</h1>
    </section>
  );
}
