import { Link } from "react-router-dom";

import Button from "./Button";
import { formatShortDate } from "../utils/formatters";
import { getDoctorProfileContent } from "../utils/doctorProfiles";
import { doctorProfileImage } from "../utils/mediaGallery";
import { textLinkClass } from "../utils/styles";

export default function DoctorList({ doctors, onSelect, selectedDoctorId }) {
  if (!doctors.length) {
    return (
      <p className="text-base leading-7 text-[var(--color-ink)]">
        The online schedule isn&apos;t available right now. Please book on WhatsApp instead.
      </p>
    );
  }

  return (
    <div className="grid gap-6">
      {doctors.map((doctor) => {
        const profile = getDoctorProfileContent(doctor);

        return (
          <article key={doctor.id}>
            <div className="flex items-center gap-4">
              <img
                alt={profile.name}
                className="h-24 w-20 shrink-0 rounded-[18px] object-cover object-top"
                src={doctorProfileImage}
              />
              <div className="min-w-0">
                <h2 className="text-xl font-semibold text-[var(--color-ink)]">{profile.name}</h2>
                <p className="mt-1 text-base text-[var(--color-cyan-deep)]">
                  {profile.professionalTitle}
                </p>
                <p className="mt-1 text-base text-[var(--color-mist)]">{profile.credentials}</p>
              </div>
            </div>

            {profile.available_dates.length ? (
              <p className="mt-4 text-base leading-7 text-[var(--color-ink)]">
                Next open date: {formatShortDate(profile.available_dates[0])}
              </p>
            ) : null}

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <Button className="w-full sm:w-auto" onClick={() => onSelect(doctor.id)}>
                {selectedDoctorId === doctor.id ? "Selected" : "Choose a date"}
              </Button>
              <Link className={textLinkClass} to={`/doctors/${doctor.id}`}>
                View full profile
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
