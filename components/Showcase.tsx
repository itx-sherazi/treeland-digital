import Image from "next/image";
import { showcase } from "@/lib/images";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Showcase() {
  return (
    <section id="innovation" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="AI & Innovation"
          title={
            <>
              Technology that thinks <span className="text-gradient">ahead.</span>
            </>
          }
          text="From data science to industrial automation, here's how we put AI and modern engineering to work for growing businesses."
        />

        <div className="mt-14 grid auto-rows-[minmax(18rem,auto)] gap-5 md:grid-cols-3">
          {showcase.map((item, i) => {
            const big = !!item.span;
            return (
              <Reveal key={item.src} delay={(i % 3) * 100} variant="zoom" className={`h-full ${item.span ?? ""}`}>
                <figure className="group relative h-full min-h-[18rem] overflow-hidden rounded-3xl bg-brand-900">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={big ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/50 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-800 backdrop-blur">
                    {item.tag}
                  </span>
                  <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                    <Icon name="arrowUpRight" className="size-5" />
                  </span>

                  <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <h3 className={`font-display font-extrabold text-white ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 leading-relaxed text-white/80 transition-all duration-500 ${
                        big ? "max-w-md text-base" : "text-sm md:max-h-0 md:opacity-0 md:group-hover:max-h-32 md:group-hover:opacity-100"
                      }`}
                    >
                      {item.description}
                    </p>
                    <span className="mt-4 block h-0.5 w-12 rounded-full bg-gradient-to-r from-gold-400 to-brand-400 transition-all duration-500 group-hover:w-24" />
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-800 px-7 py-4 font-semibold text-white shadow-xl shadow-brand-900/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
          >
            Bring AI to your business
            <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
