export default function TreatmentAreas({ areas, className = "" }) {
  return (
    <div className={`grid gap-x-8 gap-y-6 sm:grid-cols-2 ${className}`}>
      {areas.map((item) => (
        <div key={item.area} className="border-t-2 border-[var(--color-cyan-deep)] pt-3">
          <h3 className="text-xl font-semibold leading-7 text-[var(--color-ink)]">{item.area}</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-6 text-[var(--color-ink)] marker:text-[var(--color-cyan-deep)]">
            {item.treatments.map((treatment) => (
              <li key={treatment}>{treatment}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
