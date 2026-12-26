import { NavLink, Outlet } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import { clinicPhone, getWhatsappLink } from "./utils/contact";
import { getDoctorProfileContent } from "./utils/doctorProfiles";

const { locations } = getDoctorProfileContent();

const navLinkClass = ({ isActive }) =>
  `shrink-0 whitespace-nowrap rounded-full px-2.5 py-3 text-sm sm:px-4 font-medium transition ${
    isActive
      ? "bg-[var(--color-cyan-soft)] text-[var(--color-cyan-deep)] shadow-[0_10px_24px_rgba(45,124,119,0.12)]"
      : "text-[var(--color-mist)] hover:bg-[var(--color-paper-soft)] hover:text-[var(--color-ink)]"
  }`;

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-bg)] text-[var(--color-ink)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,183,177,0.16),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(138,102,72,0.12),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.5),transparent_26%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[18rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.62),transparent)]" />

      <div className="relative z-10">
        <header className="sticky top-0 z-30 border-b border-[rgba(97,115,111,0.12)] bg-[rgba(246,243,237,0.88)] backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6 sm:py-4 lg:px-8">
            <div className="flex items-start justify-between gap-3 sm:items-center">
              <NavLink className="min-w-0" to="/">
                <p className="text-xs text-[var(--color-wood)]">
                  ENT Surgeon, Punjabi Bagh and Pitampura
                </p>
                <p className="truncate font-serif text-lg text-[var(--color-ink)] sm:text-xl">
                  Dr. Deepti Sinha
                </p>
              </NavLink>
            </div>

            <nav className="no-scrollbar mt-2 flex gap-1 sm:mt-4 sm:gap-2 overflow-x-auto rounded-[1.5rem] border border-[rgba(97,115,111,0.14)] bg-[rgba(255,255,255,0.72)] px-1 py-1 shadow-[0_14px_30px_rgba(36,53,51,0.08)]">
              <NavLink className={navLinkClass} end to="/">
                Home
              </NavLink>
              <NavLink className={navLinkClass} to="/doctors/1">
                Profile
              </NavLink>
              <NavLink className={navLinkClass} to="/recognition">
                Recognition
              </NavLink>
              <NavLink className={navLinkClass} to="/book">
                Book visit
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-14 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pb-16">
          <Outlet />
        </main>

        <footer className="mx-auto max-w-6xl border-t border-[var(--color-line)] px-4 pb-28 pt-8 text-base text-[var(--color-mist)] sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <address className="space-y-2 leading-7 not-italic">
              {locations.map((item) => (
                <p key={item.name}>
                  <span className="font-semibold text-[var(--color-ink)]">{item.name}</span>,{" "}
                  {item.address}
                </p>
              ))}
              <a
                className="inline-flex min-h-11 items-center font-semibold text-[var(--color-cyan-deep)]"
                href={clinicPhone.href}
              >
                {clinicPhone.label}
              </a>
            </address>
            <div className="flex flex-wrap gap-x-5">
              <NavLink className="inline-flex min-h-11 items-center transition hover:text-[var(--color-ink)]" to="/book">
                Book a visit
              </NavLink>
              <NavLink className="inline-flex min-h-11 items-center transition hover:text-[var(--color-ink)]" to="/doctors/1">
                Doctor profile
              </NavLink>
              <NavLink className="inline-flex min-h-11 items-center transition hover:text-[var(--color-ink)]" to="/recognition">
                Recognition
              </NavLink>
            </div>
          </div>
        </footer>
      </div>

      <a
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] p-2 text-white shadow-[0_16px_32px_rgba(36,53,51,0.24)] transition hover:scale-105"
        href={getWhatsappLink()}
        rel="noreferrer"
        target="_blank"
      >
        <FaWhatsapp aria-hidden="true" className="h-8 w-8" />
      </a>
    </div>
  );
}
