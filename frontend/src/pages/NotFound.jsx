import { Link } from "react-router-dom";

import { cardClass, headingClass, primaryButtonClass, secondaryButtonClass } from "../utils/styles";
import { useSeo } from "../seo/useSeo";

export default function NotFound() {
  useSeo({
    title: "Page Not Found | Dr. Deepti Sinha ENT",
    description: "This page doesn't exist. Go to the home page or book an appointment.",
    canonical: "https://drdeeptientdelhi.in/404",
    robots: "noindex, nofollow",
  });

  return (
    <div className={`my-4 ${cardClass}`}>
      <h1 className={headingClass}>This page doesn&apos;t exist</h1>
      <p className="mt-3 text-base leading-7 text-[var(--color-mist)]">
        The link may be old or mistyped. You can still book a visit or read about Dr. Deepti.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Link className={primaryButtonClass} to="/book">
          Book an appointment
        </Link>
        <Link className={secondaryButtonClass} to="/">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
