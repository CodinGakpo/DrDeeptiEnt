import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import TreatmentAreas from "../components/TreatmentAreas";
import { useBooking } from "../hooks/useBooking";
import { clinicPhone, getWhatsappLink } from "../utils/contact";
import { formatDateLabel } from "../utils/formatters";
import { getDoctorProfileContent } from "../utils/doctorProfiles";
import { clinicPhoto, doctorProfileImage } from "../utils/mediaGallery";
import {
  cardClass,
  headingClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  textLinkClass,
} from "../utils/styles";
import { useSeo } from "../seo/useSeo";
import { buildDoctorSchema } from "../seo/schemas";

export default function DoctorProfile() {
  useSeo({
    title: "Dr. Deepti Sinha, MBBS, DNB (ENT) | Training and Treatments",
    description:
      "ENT surgeon trained at Sir Ganga Ram Hospital, 17 years at Max Healthcare, now at CK Birla Hospital, Punjabi Bagh. Sinus surgery, vertigo, ear and voice treatment.",
    canonical: "https://drdeeptientdelhi.in/doctors/1",
    structuredData: buildDoctorSchema(),
  });

  const { doctorId } = useParams();
  const { doctors, loadDoctors } = useBooking();

  useEffect(() => {
    loadDoctors().catch(() => {});
  }, [loadDoctors]);

  const doctor = getDoctorProfileContent(doctors.find((item) => item.id === Number(doctorId)));
  const nextDate = doctor.available_dates[0];

  return (
    <div className="space-y-5 py-2 sm:space-y-8 sm:py-6 lg:py-8">
      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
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
            {doctor.intro}
          </p>
          <p className="mt-2 text-base leading-7 text-[var(--color-mist)]">
            Speaks {doctor.languages.join(", ")}.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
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
        </div>

        <div className={cardClass}>
          <h2 className={labelClass}>Where to visit</h2>
          <ul className="divide-y divide-[var(--color-line)]">
            {doctor.locations.map((item) => (
              <li key={item.name} className="py-4">
                <p className="text-lg font-semibold text-[var(--color-ink)]">{item.name}</p>
                <p className="mt-1 text-base leading-6 text-[var(--color-mist)]">{item.address}</p>
                <p className="mt-1 text-base text-[var(--color-ink)]">
                  {item.days}, by appointment
                </p>
                {item.onlineBooking && nextDate ? (
                  <p className="mt-1 text-base text-[var(--color-cyan-deep)]">
                    Next open date: {formatDateLabel(nextDate)}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-x-5">
                  <a className={textLinkClass} href={item.mapUrl} rel="noreferrer" target="_blank">
                    <FaMapMarkerAlt aria-hidden="true" />
                    Map
                  </a>
                  {item.phone ? (
                    <a className={textLinkClass} href={item.phone.href}>
                      <FaPhoneAlt aria-hidden="true" />
                      {item.phone.label}
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col border-t border-[var(--color-line)] pt-2">
            <a className={textLinkClass} href={clinicPhone.href}>
              {clinicPhone.label}
            </a>
            <a className={`${textLinkClass} break-all`} href={`mailto:${doctor.email}`}>
              {doctor.email}
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className={cardClass}>
          <h2 className="font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-3xl">
            Treatment focus
          </h2>
          <TreatmentAreas areas={doctor.treatmentAreas} className="mt-5" />
        </div>

        <figure className={cardClass}>
          <img
            alt={clinicPhoto.alt}
            className="w-full rounded-[18px]"
            loading="lazy"
            src={clinicPhoto.src}
          />
          <figcaption className="mt-4 text-base leading-7 text-[var(--color-mist)]">
            {clinicPhoto.caption}
          </figcaption>
        </figure>
      </section>

      <section id="doctor-background" className={`${cardClass} scroll-mt-32`}>
        <h2 className={labelClass}>Career and training</h2>
        <div className="mt-1 grid gap-x-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ol className="divide-y divide-[var(--color-line)]">
            {doctor.timeline.map((item) => (
              <li key={`${item.title}-${item.place}`} className="py-4">
                <p className="text-base text-[var(--color-wood)]">{item.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-[var(--color-ink)]">{item.title}</h3>
                <p className="text-base leading-7 text-[var(--color-cyan-deep)]">{item.place}</p>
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
            <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">Life member</h3>
            <ul className="mt-2 space-y-2 text-base leading-7 text-[var(--color-mist)]">
              {doctor.memberships.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">Also</h3>
            <ul className="mt-2 space-y-2 text-base leading-7 text-[var(--color-mist)]">
              {doctor.otherCredentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className={headingClass}>Fellowship, talks and textbook</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-5">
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
        <Link className={`mt-3 ${textLinkClass}`} to="/recognition">
          See photos of the talks and awards
        </Link>
      </section>

      <section className={cardClass}>
        <h2 className={labelClass}>Before your visit</h2>
        <ul className="mt-1 divide-y divide-[var(--color-line)]">
          {doctor.visitChecklist.map((item) => (
            <li key={item} className="py-3 text-base leading-7 text-[var(--color-ink)]">
              {item}
            </li>
          ))}
        </ul>
        <Link className={`mt-3 ${primaryButtonClass}`} to={doctor.appointmentLink}>
          Book an appointment
        </Link>
      </section>
    </div>
  );
}
