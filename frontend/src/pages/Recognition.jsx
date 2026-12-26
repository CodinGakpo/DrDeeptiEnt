import { Link } from "react-router-dom";

import { useSeo } from "../seo/useSeo";
import { articles, awards, conferences, eventPhotos, testimonials } from "../utils/mediaGallery";
import { cardClass, headingClass, primaryButtonClass } from "../utils/styles";

function GalleryCard({ item }) {
  return (
    <figure className={cardClass}>
      <img
        alt={item.alt}
        className={`w-full rounded-[18px] ${item.fit === "contain" ? "bg-[var(--color-paper-soft)] object-contain" : "aspect-[4/3] object-cover object-center"}`}
        loading="lazy"
        src={item.src}
      />
      <figcaption className="mt-4">
        <span className="block text-lg font-semibold leading-7 text-[var(--color-ink)]">
          {item.title}
        </span>
        <span className="mt-1 block text-base leading-7 text-[var(--color-mist)]">
          {item.caption}
        </span>
      </figcaption>
    </figure>
  );
}

function GallerySection({ columns = "", items, title }) {
  return (
    <section>
      <h2 className={headingClass}>{title}</h2>
      <div className={`mt-4 grid items-start gap-4 sm:grid-cols-2 sm:gap-5 ${columns}`}>
        {items.map((item) => (
          <GalleryCard key={item.src} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function Recognition() {
  useSeo({
    title: "Talks, Awards and Writing | Dr. Deepti Sinha",
    description:
      "Dr. Deepti Sinha's vertigo talks at IAOHNS 2025 and NESCON 2025, IMA Rohini Zone awards, ENT atlas and health writing.",
    canonical: "https://drdeeptientdelhi.in/recognition",
  });

  return (
    <div className="space-y-8 py-2 sm:space-y-12 sm:py-6 lg:py-8">
      <header className="max-w-3xl">
        <h1 className="font-serif text-[2rem] leading-tight text-[var(--color-ink)] sm:text-5xl">
          Talks, awards and writing
        </h1>
        <p className="mt-3 text-base leading-7 text-[var(--color-mist)] sm:text-lg sm:leading-8">
          Dr. Deepti spoke on vertigo at two national conferences in 2025, and received two honours
          from the Indian Medical Association&apos;s Rohini Zone the same year.
        </p>
      </header>

      <GallerySection columns="lg:grid-cols-3" items={conferences} title="Conference talks" />
      <GallerySection columns="lg:grid-cols-4" items={awards} title="Awards" />
      <GallerySection items={articles} title="Writing for patients" />
      <GallerySection items={testimonials} title="Patient reviews" />

      <section>
        <h2 className={headingClass}>At an auditorium event</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {eventPhotos.map((item) => (
            <img
              key={item.src}
              alt={item.alt}
              className="aspect-[4/3] w-full rounded-[18px] object-cover"
              loading="lazy"
              src={item.src}
            />
          ))}
        </div>
      </section>

      <Link className={primaryButtonClass} to="/book">
        Book an appointment
      </Link>
    </div>
  );
}
