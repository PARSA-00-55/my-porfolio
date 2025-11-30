import Header from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Header />
      <section className="max-w-3xl mx-auto px-8 flex flex-col gap-16">
        <Hero />
        <Hero />
        <Hero />
        <Hero />
        <Hero />
        <Hero />
        <Hero />
        <Hero />
        <Hero />
      </section>
    </main>
  );
}
