import Image from "next/image";
import { images } from "@/lib/images";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pillars: { icon: IconName; title: string; text: string; tone: string }[] = [
  { icon: "cpu", title: "Technology", text: "Modern stacks that are fast, secure and built to scale.", tone: "from-brand-600 to-brand-400" },
  { icon: "pen", title: "Creativity", text: "Design that makes your brand memorable and easy to trust.", tone: "from-gold-500 to-gold-300" },
  { icon: "target", title: "Strategy", text: "Every decision tied to a clear business outcome.", tone: "from-brand-800 to-brand-600" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute inset-y-0 right-0 -z-0 hidden w-1/2 bg-grid mask-fade lg:block" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Treeland Digital"
            title={
              <>
                Technology, Creativity &amp; Strategy — <span className="text-gradient">Working Together.</span>
              </>
            }
          />
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Treeland Digital combines technology, creativity, and strategic thinking to help businesses build
              meaningful digital experiences.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              From websites and software applications to marketing, automation, and digital transformation, we help
              businesses turn ideas into scalable solutions.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
            {["Innovate", "Grow", "Connect"].map((w, i) => (
              <span
                key={w}
                className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 font-display text-sm font-bold text-brand-800"
              >
                <span className={`size-2 rounded-full ${i === 1 ? "bg-gold-400" : "bg-brand-500"}`} />
                {w}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Visual: three interlocking pillars */}
        <div className="relative mx-auto w-full max-w-lg">
          <Reveal variant="zoom">
            <figure className="group relative overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-25px_rgb(6_58_50/0.5)]">
              <Image
                src={images.about.src}
                alt={images.about.alt}
                width={images.about.width}
                height={images.about.height}
                sizes="(min-width: 1024px) 512px, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-brand-950/90 via-brand-950/20 to-transparent" />
              <figcaption className="absolute inset-x-0 top-0 p-6">
                <p className="font-display text-xl font-bold text-white">{images.about.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{images.about.description}</p>
              </figcaption>
            </figure>
          </Reveal>
          <div className="relative -mt-6 grid gap-4 px-3 sm:px-6">
            {pillars.map((p, i) => (
              <Reveal
                key={p.title}
                variant="right"
                delay={i * 140}
                className={i === 1 ? "sm:ml-10" : i === 2 ? "sm:ml-5" : ""}
              >
                <div className="group flex items-center gap-5 rounded-3xl border border-brand-100 bg-white/95 p-4 shadow-[0_20px_50px_-25px_rgb(6_58_50/0.35)] backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgb(6_58_50/0.4)] sm:p-6">
                  <span
                    className={`grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${p.tone} text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105`}
                  >
                    <Icon name={p.icon} className="size-8" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-brand-900">{p.title}</h3>
                    <p className="mt-1 text-[15px] text-muted">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
