import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

import { useBooking } from "../hooks/useBooking";
import { formatShortDate } from "../utils/formatters";
import { getWhatsappLink } from "../utils/contact";
import { getPrimaryDoctorProfile } from "../utils/doctorProfiles";
import { doctorProfileImage, recognitionPreview } from "../utils/mediaGallery";
import { useSeo } from "../seo/useSeo";
import { buildClinicSchema } from "../seo/schemas";

const cardClass =
  "rounded-[24px] border border-[var(--color-line)] bg-[var(--color-paper)] p-5 shadow-[0_18px_40px_rgba(36,53,51,0.05)] sm:p-7";
const labelClass = "text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-wood)]";
const headingClass =
  "mt-2 font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-3xl";
const textLinkClass =
  "inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[var(--color-cyan-deep)] transition hover:text-[var(--color-wood-deep)]";
const primaryButtonClass =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-cyan-deep)] px-6 text-base font-semibold text-white transition hover:bg-[var(--color-ink)] sm:w-auto";
const secondaryButtonClass =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[rgba(45,124,119,0.28)] bg-white px-6 text-base font-semibold text-[var(--color-cyan-deep)] transition hover:bg-[var(--color-cyan-soft)] sm:w-auto";

export default function Home() {
  useSeo({
    title: "Dr. Deepti Sinha | ENT Specialist in Delhi",
    description:
      "Book ENT consultations with Dr. Deepti Sinha in Delhi for sinus, allergy, ear, vertigo, and throat concerns.",
    canonical: "https://drdeeptientdelhi.in/",
    structuredData: buildClinicSchema(),
  });

  const { doctors, loadDoctors, loadingDoctors } = useBooking();

  useEffect(() => {
    loadDoctors().catch(() => {});
  }, [loadDoctors]);

  const doctor = getPrimaryDoctorProfile(doctors);
  const profileLink = `/doctors/${doctor.id ?? 1}`;
  const nextPublishedDates = doctor.available_dates.slice(0, 3);

  return (
    <div className="space-y-5 py-2 sm:space-y-8 sm:py-6 lg:py-8">
      <section className="grid gap-5 xl:grid-cols-[1.04fr_0.96fr]">
        <div className={cardClass}>
          <div className="flex items-center gap-4 sm:gap-6">
            <img
              alt={doctor.name}
              className="h-28 w-24 shrink-0 rounded-[20px] object-cover object-top sm:h-40 sm:w-32"
              src={doctorProfileImage}
            />
            <div className="min-w-0">
              <h1 className="font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-4xl">
                {doctor.name}
              </h1>
              <p className="mt-2 text-base font-semibold leading-6 text-[var(--color-cyan-deep)]">
                {doctor.professionalTitle}
              </p>
              <p className="mt-1 text-base text-[var(--color-wood-deep)]">{doctor.credentials}</p>
            </div>
          </div>

          <p className="mt-5 text-base leading-7 text-[var(--color-ink)] sm:text-lg sm:leading-8">
            {doctor.homeIntro}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link className={primaryButtonClass} to={doctor.appointmentLink}>
              Book an appointment
            </Link>
            <Link className={secondaryButtonClass} to={profileLink}>
              View doctor profile
            </Link>
          </div>

          <ul className="mt-6 grid gap-x-6 border-t border-[var(--color-line)] sm:grid-cols-2">
            {doctor.locations.map((item) => (
              <li
                key={item.name}
                className="border-b border-[var(--color-line)] py-4 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
              >
                <p className="text-base font-semibold text-[var(--color-ink)]">{item.name}</p>
                <p className="mt-1 text-base leading-6 text-[var(--color-mist)]">{item.address}</p>
                <p className="mt-1 text-base text-[var(--color-ink)]">{item.days}</p>
                <div className="mt-1 flex flex-wrap gap-x-5">
                  <a className={textLinkClass} href={item.mapUrl} rel="noreferrer" target="_blank">
                    <FaMapMarkerAlt aria-hidden="true" />
                    Map
                  </a>
                  {item.onlineBooking ? null : (
                    <a
                      className={textLinkClass}
                      href={getWhatsappLink(
                        `Hi, I would like to book an appointment at ${item.name}, Pitampura`,
                      )}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <FaWhatsapp aria-hidden="true" />
                      Book on WhatsApp
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-5">
          <div className={cardClass}>
            <h2 className={labelClass}>Next open dates at CK Birla</h2>
            {nextPublishedDates.length ? (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {nextPublishedDates.map((dateValue) => (
                  <Link
                    key={dateValue}
                    className="flex min-h-12 items-center justify-center rounded-[14px] bg-[var(--color-cyan-soft)] px-2 text-center text-base font-semibold text-[var(--color-cyan-deep)]"
                    to={doctor.appointmentLink}
                  >
                    {formatShortDate(dateValue)}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-base leading-7 text-[var(--color-ink)]">
                {loadingDoctors
                  ? "Checking the schedule..."
                  : "Message us on WhatsApp for the next available date."}
              </p>
            )}
          </div>

          <div className={cardClass}>
            <h2 className={labelClass}>Treatment focus</h2>
            <dl className="mt-1 divide-y divide-[var(--color-line)]">
              {doctor.treatmentAreas.map((item) => (
                <div key={item.area} className="py-4 last:pb-0">
                  <dt className="text-lg font-semibold text-[var(--color-ink)]">{item.area}</dt>
                  <dd className="mt-1 text-base leading-7 text-[var(--color-mist)]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={cardClass}>
        <h2 className={labelClass}>Professional background</h2>
        <div className="mt-1 grid gap-x-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ol className="divide-y divide-[var(--color-line)]">
            {doctor.timeline.map((item) => (
              <li key={`${item.title}-${item.place}`} className="py-4">
                <p className="text-base text-[var(--color-wood)]">{item.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-[var(--color-ink)]">{item.title}</h3>
                <p className="text-base leading-7 text-[var(--color-cyan-deep)]">{item.place}</p>
                {item.points.map((point) => (
                  <p key={point} className="mt-1 text-base leading-7 text-[var(--color-mist)]">
                    {point}
                  </p>
                ))}
              </li>
            ))}
          </ol>

          <div className="border-t border-[var(--color-line)] pt-4 lg:border-t-0">
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">Education</h3>
            <ul className="mt-2 space-y-2 text-base leading-7 text-[var(--color-mist)]">
              {doctor.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">Languages</h3>
            <p className="mt-2 text-base text-[var(--color-mist)]">{doctor.languages.join(", ")}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className={cardClass}>
          <p className={labelClass}>When to get it checked</p>
          <h2 className={headingClass}>The cold went. The blocked nose didn&apos;t.</h2>
          <ul className="mt-3 divide-y divide-[var(--color-line)]">
            {doctor.symptomChecks.map((item) => (
              <li key={item} className="py-3 text-base leading-7 text-[var(--color-ink)]">
                {item}
              </li>
            ))}
          </ul>
          <Link className={`mt-3 ${primaryButtonClass}`} to={doctor.appointmentLink}>
            Book an appointment
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
          {doctor.trainingHighlights.map((item) => (
            <article key={item.label} className={cardClass}>
              <p className={labelClass}>{item.label}</p>
              <h3 className="mt-2 text-lg font-semibold leading-6 text-[var(--color-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-[var(--color-mist)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-3xl">
          Talks, awards and writing
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--color-mist)]">
          The Indian Medical Association&apos;s Rohini Zone honoured Dr. Deepti twice in 2025: the
          Rohini Ratna in January and the Award of Excellence in September.
        </p>
        <div className="mt-5 grid gap-6 sm:grid-cols-3 sm:gap-5">
          {recognitionPreview.map((item) => (
            <figure key={item.src}>
              <img
                alt=""
                className={`h-[210px] w-full rounded-[18px] border border-[var(--color-line)] ${item.fit === "contain" ? "bg-[var(--color-paper-soft)] object-contain p-2" : "object-cover object-center"}`}
                loading="lazy"
                src={item.src}
              />
              <figcaption className="mt-3">
                <span className={labelClass}>{item.eyebrow}</span>
                <span className="mt-1 block text-base font-semibold leading-6 text-[var(--color-ink)]">
                  {item.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link className={`mt-3 ${textLinkClass}`} to="/recognition">
          See all talks and awards
        </Link>
      </section>

      <section id="patient-guidance" className="scroll-mt-32 space-y-4">
        <h2 className="font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-3xl">
          Ear care you can start today
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {doctor.publicAdvice.map((item) => (
            <article key={item.title} className={cardClass}>
              <h3 className="text-xl font-semibold leading-7 text-[var(--color-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-[var(--color-mist)]">{item.summary}</p>
              <ul className="mt-2 divide-y divide-[var(--color-line)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="py-3 text-base leading-7 text-[var(--color-ink)]">
                    {bullet}
                  </li>
                ))}
              </ul>
              <ul className="mt-2 space-y-1 rounded-[18px] bg-[var(--color-cyan-soft)] p-4 text-base font-medium leading-7 text-[var(--color-cyan-deep)]">
                {item.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={`${cardClass} lg:flex lg:items-center lg:justify-between lg:gap-8`}>
        <p className="text-lg font-semibold leading-7 text-[var(--color-ink)]">
          Book CK Birla online, or message us on WhatsApp for Pitampura.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
          <Link className={primaryButtonClass} to={doctor.appointmentLink}>
            Book an appointment
          </Link>
          <a
            className={secondaryButtonClass}
            href={getWhatsappLink()}
            rel="noreferrer"
            target="_blank"
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
