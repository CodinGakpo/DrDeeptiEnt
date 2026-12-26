import { formatTimeLabel, getDayPart } from "../utils/formatters";
import { labelClass } from "../utils/styles";

export default function SlotGrid({ onSelect, selectedSlotId, slots }) {
  const groups = slots.reduce((accumulator, slot) => {
    const dayPart = getDayPart(slot.start_time);

    if (!accumulator[dayPart]) {
      accumulator[dayPart] = [];
    }

    accumulator[dayPart].push(slot);
    return accumulator;
  }, {});

  const orderedGroups = ["Morning", "Afternoon", "Evening"].filter(
    (groupName) => groups[groupName]?.length,
  );

  return (
    <div className="space-y-5">
      {orderedGroups.map((groupName) => (
        <section key={groupName}>
          <h3 className={labelClass}>{groupName}</h3>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {groups[groupName].map((slot) => {
              const isBooked = slot.is_booked === true;
              const isSelected = selectedSlotId === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => !isBooked && onSelect(slot.id)}
                  disabled={isBooked}
                  className={`min-h-12 rounded-[14px] border px-3 text-base font-semibold transition ${isBooked ? "cursor-not-allowed border-[var(--color-line)] bg-[rgba(97,115,111,0.06)] text-[var(--color-mist)]" : isSelected ? "border-[var(--color-cyan-deep)] bg-[var(--color-cyan-deep)] text-white" : "border-[rgba(45,124,119,0.28)] bg-white text-[var(--color-cyan-deep)] hover:bg-[var(--color-cyan-soft)]"}`}
                >
                  {formatTimeLabel(slot.start_time)}
                  {isBooked ? " (booked)" : ""}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
