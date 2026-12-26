import { useEffect, useState, useRef } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useSearchParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import Button from "../components/Button";
import DoctorList from "../components/DoctorList";
import SlotGrid from "../components/SlotGrid";
import { useBooking } from "../hooks/useBooking";
import { getApiErrorMessage } from "../utils/api";
import { formatDateLabel, formatTimeRange } from "../utils/formatters";
import { getDoctorProfileContent } from "../utils/doctorProfiles";
import { auth } from "../utils/firebase";
import { useSeo } from "../seo/useSeo";
import { getWhatsappLink } from "../utils/contact";
import { cardClass, labelClass, primaryButtonClass, textLinkClass } from "../utils/styles";

const { locations } = getDoctorProfileContent();
const bookingLocation = locations.find((item) => item.onlineBooking);
const whatsappLocation = locations.find((item) => !item.onlineBooking);

const stepHeadingClass = "text-2xl font-semibold leading-8 text-[var(--color-ink)]";

const bookingSteps = [
  { step: 1, title: "Doctor" },
  { step: 2, title: "Date" },
  { step: 3, title: "Time" },
  { step: 4, title: "Patient" },
  { step: 5, title: "Confirm" },
];

const initialPatientForm = {
  name: "",
  age: "",
  sex: "Female",
  phone: "",
};

const initialOtpState = {
  requested: false,
  loading: false,
  message: "",
  debugOtp: "",
  phone: "",
};

const fieldClassName =
  "w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-paper)] min-h-12 px-4 py-3 text-base text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-mist)] focus:border-[rgba(45,124,119,0.32)] focus:bg-[var(--color-paper-soft)]";

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[var(--color-line)] py-3 text-base last:border-b-0">
      <dt className="text-[var(--color-mist)]">{label}</dt>
      <dd className="text-right font-medium text-[var(--color-ink)]">{value}</dd>
    </div>
  );
}

function VisitChecklist({ items = [] }) {
  return (
    <div className="mt-4 rounded-[18px] bg-[var(--color-cyan-soft)] p-4">
      <h3 className="text-base font-semibold text-[var(--color-ink)]">For your visit</h3>
      <ul className="mt-2 space-y-2 text-base leading-7 text-[var(--color-ink)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function isValidPhone(phone) {
  return phone.length >= 10 && phone.length <= 15;
}

export default function BookAppointment() {
  useSeo({
    title: "Book ENT Appointment | Dr. Deepti Sinha",
    description:
      "Book a 15-minute visit with ENT surgeon Dr. Deepti Sinha at CK Birla Hospital, Punjabi Bagh. Pick a date and time, then confirm with a code sent to your phone.",
    canonical: "https://drdeeptientdelhi.in/book",
  });

  const [searchParams] = useSearchParams();
  const preferredDoctorId = Number(searchParams.get("doctor"));

  const {
    doctors,
    slots,
    error,
    clearError,
    loadDoctors,
    loadSlots,
    loadingDoctors,
    loadingSlots,
    resetSlots,
    requestOTP,
    bookAppointment,
  } = useBooking();

  const [step, setStep] = useState(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [patientForm, setPatientForm] = useState(initialPatientForm);
  const [otp, setOtp] = useState("");
  const [otpState, setOtpState] = useState(initialOtpState);
  const [actionError, setActionError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const recaptchaVerifier = useRef(null);

  useEffect(() => {
    loadDoctors()
      .then((doctorList) => {
        if (
          Number.isFinite(preferredDoctorId) &&
          doctorList.some((doctor) => doctor.id === preferredDoctorId)
        ) {
          setSelectedDoctorId(preferredDoctorId);
          setStep(2);
        }
      })
      .catch(() => {});
  }, [loadDoctors, preferredDoctorId]);

  useEffect(() => {
    if (selectedDoctorId && step === 1) {
      setStep(2);
    }
  }, [selectedDoctorId, step]);

  const selectedDoctor = doctors.find((doctor) => doctor.id === selectedDoctorId);
  const selectedDoctorProfile = selectedDoctor
    ? getDoctorProfileContent(selectedDoctor)
    : null;
  const selectedSlot = slots.find((slot) => slot.id === selectedSlotId);
  const visibleError = actionError || error;

  const selectedSummary = {
    date: selectedDate ? formatDateLabel(selectedDate) : "",
    slot: selectedSlot
      ? formatTimeRange(selectedSlot.start_time, selectedSlot.end_time)
      : "",
    patient: patientForm.name,
    phone: patientForm.phone,
  };

  function jumpBack(targetStep) {
    if (targetStep < step) {
      if (targetStep === 1) {
        setSelectedDoctorId(null);
        setSelectedDate("");
        setSelectedSlotId(null);
        resetSlots();
      }
      setStep(targetStep);
      setActionError("");
    }
  }

  function handleDoctorSelect(doctorId) {
    clearError();
    setActionError("");
    setReceipt(null);
    setSelectedDoctorId(doctorId);
    setSelectedDate("");
    setSelectedSlotId(null);
    setOtp("");
    setOtpState(initialOtpState);
    resetSlots();
    setStep(2);
  }

  async function handleLoadSchedule() {
    if (!selectedDoctorId || !selectedDate) {
      setActionError("Choose a date first.");
      return;
    }

    clearError();
    setActionError("");
    setSelectedSlotId(null);

    try {
      await loadSlots(selectedDoctorId, selectedDate);
      setStep(3);
    } catch (requestError) {
      setActionError(
        getApiErrorMessage(requestError, "We could not load times for that date. Please try again."),
      );
    }
  }

  function handlePatientFieldChange(field, value) {
    setPatientForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (field === "phone" && otpState.requested && value !== otpState.phone) {
      setOtp("");
      setOtpState(initialOtpState);
    }
  }

  function handleContinueToVerification() {
    if (!selectedSlotId) {
      setActionError("Choose a time first.");
      return;
    }

    if (!patientForm.name.trim()) {
      setActionError("Enter the patient's name.");
      return;
    }

    if (!patientForm.age || Number(patientForm.age) <= 0) {
      setActionError("Enter the patient's age.");
      return;
    }

    if (!isValidPhone(patientForm.phone)) {
      setActionError("Enter a valid mobile number.");
      return;
    }

    clearError();
    setActionError("");
    setStep(5);
  }

  async function handleRequestOtp() {
    if (!isValidPhone(patientForm.phone)) {
      setActionError("Enter a valid mobile number.");
      return;
    }

    clearError();
    setActionError("");
    setOtpState((current) => ({
      ...current,
      loading: true,
    }));

    try {
      if (!recaptchaVerifier.current) {
        recaptchaVerifier.current = new RecaptchaVerifier(auth, "recaptcha-container", {
          size: "invisible",
        });
      }

      let phoneStr = patientForm.phone;
      if (phoneStr.length === 10) {
        phoneStr = "+91" + phoneStr;
      } else if (!phoneStr.startsWith("+")) {
        phoneStr = "+" + phoneStr;
      }

      const result = await signInWithPhoneNumber(auth, phoneStr, recaptchaVerifier.current);
      setConfirmationResult(result);

      setOtpState({
        requested: true,
        loading: false,
        message: "Code sent. It can take a few minutes to arrive.",
        debugOtp: "",
        phone: patientForm.phone,
      });
    } catch {
      setOtpState(initialOtpState);
      if (recaptchaVerifier.current) {
        recaptchaVerifier.current.render().then((widgetId) => {
          if (window.grecaptcha) {
            window.grecaptcha.reset(widgetId);
          }
        }).catch(() => {});
      }
      setActionError(
        "We could not send the code. Check the mobile number and try again, or message us on WhatsApp.",
      );
    }
  }

  async function handleConfirmAppointment() {
    if (!otpState.requested || !confirmationResult) {
      setActionError("Tap Send code first.");
      return;
    }

    if (otp.length !== 6) {
      setActionError("Enter the 6-digit code from the SMS.");
      return;
    }

    clearError();
    setActionError("");
    setBookingLoading(true);

    try {
      const result = await confirmationResult.confirm(otp);
      const firebaseToken = await result.user.getIdToken();

      const response = await bookAppointment({
        phone_number: patientForm.phone,
        firebase_token: firebaseToken,
        slot_id: selectedSlotId,
        name: patientForm.name.trim(),
        age: Number(patientForm.age),
        sex: patientForm.sex,
      });

      setReceipt(response.appointment || null);
      setStep(6);
    } catch (requestError) {
      setActionError(
        requestError.code?.startsWith("auth/")
          ? "That code is wrong or has expired. Check the SMS, or send a new code."
          : getApiErrorMessage(requestError, "We could not confirm the appointment. Please try again."),
      );
    } finally {
      setBookingLoading(false);
    }
  }

  function startAnotherBooking() {
    setStep(1);
    setSelectedDoctorId(null);
    setSelectedDate("");
    setSelectedSlotId(null);
    setPatientForm(initialPatientForm);
    setOtp("");
    setOtpState(initialOtpState);
    setActionError("");
    setReceipt(null);
    resetSlots();
  }

  return (
    <div className="space-y-5 py-2 sm:py-6">
      <div id="recaptcha-container"></div>

      <div>
        <h1 className="font-serif text-[1.75rem] leading-tight text-[var(--color-ink)] sm:text-4xl">
          Book a visit with Dr. Deepti
        </h1>
        <p className="mt-2 text-base leading-7 text-[var(--color-mist)]">
          {bookingLocation.name}, {bookingLocation.address}
        </p>
      </div>

      {step < 6 ? (
        <ol className="grid grid-cols-5 gap-1.5 sm:gap-3">
          {bookingSteps.map((item) => (
            <li key={item.step}>
              <button
                aria-current={step === item.step ? "step" : undefined}
                className={`min-h-11 w-full border-t-4 pt-2 text-left text-sm font-semibold sm:text-base ${step >= item.step ? "border-[var(--color-cyan-deep)] text-[var(--color-cyan-deep)]" : "border-[var(--color-line)] text-[var(--color-mist)]"}`}
                disabled={item.step >= step}
                onClick={() => jumpBack(item.step)}
                type="button"
              >
                {item.title}
              </button>
            </li>
          ))}
        </ol>
      ) : null}

      <div
        className={`grid items-start gap-5 ${step > 3 && step < 6 ? "lg:grid-cols-[1.4fr_0.8fr]" : ""}`}
      >
        <section className={cardClass}>
          {visibleError ? (
            <p
              className="mb-5 rounded-[18px] bg-[rgba(164,79,79,0.08)] px-4 py-3 text-base leading-7 text-[var(--color-danger)]"
              role="alert"
            >
              {visibleError}
            </p>
          ) : null}

          {step === 1 ? (
            loadingDoctors && !doctors.length ? (
              <p className="text-base leading-7 text-[var(--color-mist)]">
                Loading the schedule. The first load can take up to a minute.
              </p>
            ) : (
              <DoctorList
                doctors={doctors}
                onSelect={handleDoctorSelect}
                selectedDoctorId={selectedDoctorId}
              />
            )
          ) : null}

          {step === 2 ? (
            <div className="max-w-xl">
              <h2 className={stepHeadingClass}>Which day suits you?</h2>
              <label
                className="mt-4 block text-base font-medium text-[var(--color-ink)]"
                htmlFor="visit-date"
              >
                Visit date
              </label>
              <input
                id="visit-date"
                className={`${fieldClassName} mt-2`}
                min={new Date().toISOString().split("T")[0]}
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
              <Button className="mt-4 w-full sm:w-auto" onClick={handleLoadSchedule}>
                {loadingSlots ? "Loading times..." : "Show available times"}
              </Button>
              <p className="mt-6 border-t border-[var(--color-line)] pt-4 text-base leading-7 text-[var(--color-mist)]">
                Want {whatsappLocation.name} in Pitampura instead?
              </p>
              <a
                className={textLinkClass}
                href={getWhatsappLink(
                  `Hi, I would like to book an appointment at ${whatsappLocation.name}, Pitampura`,
                )}
                rel="noreferrer"
                target="_blank"
              >
                <FaWhatsapp aria-hidden="true" />
                Book on WhatsApp
              </a>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-5">
              <div>
                <h2 className={stepHeadingClass}>Choose a time</h2>
                <p className="mt-1 text-base leading-7 text-[var(--color-mist)]">
                  {formatDateLabel(selectedDate)}. Each visit is 15 minutes.
                </p>
              </div>

              {slots.length ? (
                <SlotGrid
                  onSelect={(slotId) => {
                    setSelectedSlotId(slotId);
                    setStep(4);
                    setActionError("");
                  }}
                  selectedSlotId={selectedSlotId}
                  slots={slots}
                />
              ) : (
                <p className="text-base leading-7 text-[var(--color-ink)]">
                  No online times on this day. Choose another date, or message us on WhatsApp.
                </p>
              )}

              <Button className="w-full sm:w-auto" onClick={() => jumpBack(2)} variant="ghost">
                Change date
              </Button>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-5">
              <h2 className={stepHeadingClass}>Who is the visit for?</h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-base font-medium text-[var(--color-ink)]">
                  <span className="mb-2 block">Patient&apos;s full name</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    value={patientForm.name}
                    onChange={(event) => handlePatientFieldChange("name", event.target.value)}
                  />
                </label>

                <label className="block text-base font-medium text-[var(--color-ink)]">
                  <span className="mb-2 block">Age in years</span>
                  <input
                    className={fieldClassName}
                    inputMode="numeric"
                    min="1"
                    type="number"
                    value={patientForm.age}
                    onChange={(event) => handlePatientFieldChange("age", event.target.value)}
                  />
                </label>

                <label className="block text-base font-medium text-[var(--color-ink)]">
                  <span className="mb-2 block">Sex</span>
                  <select
                    className={fieldClassName}
                    value={patientForm.sex}
                    onChange={(event) => handlePatientFieldChange("sex", event.target.value)}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="block text-base font-medium text-[var(--color-ink)]">
                  <span className="mb-2 block">Mobile number for the SMS code</span>
                  <input
                    className={fieldClassName}
                    inputMode="numeric"
                    maxLength={15}
                    placeholder="10-digit number"
                    type="tel"
                    value={patientForm.phone}
                    onChange={(event) =>
                      handlePatientFieldChange(
                        "phone",
                        event.target.value.replace(/\D/g, "").slice(0, 15),
                      )
                    }
                  />
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="w-full sm:w-auto" onClick={handleContinueToVerification}>
                  Continue
                </Button>
                <Button className="w-full sm:w-auto" onClick={() => jumpBack(3)} variant="ghost">
                  Change time
                </Button>
              </div>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-5">
              <div>
                <h2 className={stepHeadingClass}>Confirm with an SMS code</h2>
                <p className="mt-1 text-base leading-7 text-[var(--color-mist)]">
                  We&apos;ll text a 6-digit code to {patientForm.phone}. Your visit is booked once
                  you enter it.
                </p>
              </div>

              {otpState.requested ? (
                <div>
                  <p className="text-base leading-7 text-[var(--color-mist)]">{otpState.message}</p>

                  {otpState.debugOtp ? (
                    <p className="mt-3 text-base text-[var(--color-wood-deep)]">
                      Dev mode OTP: <span className="font-semibold">{otpState.debugOtp}</span>
                    </p>
                  ) : null}

                  <label className="mt-4 block text-base font-medium text-[var(--color-ink)]">
                    <span className="mb-2 block">6-digit code</span>
                    <input
                      autoComplete="one-time-code"
                      className={fieldClassName}
                      inputMode="numeric"
                      maxLength={6}
                      type="text"
                      value={otp}
                      onChange={(event) =>
                        setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                    />
                  </label>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                {otpState.requested ? (
                  <Button className="w-full sm:w-auto" onClick={handleConfirmAppointment}>
                    {bookingLoading ? "Booking..." : "Confirm appointment"}
                  </Button>
                ) : null}
                <Button
                  className="w-full sm:w-auto"
                  onClick={handleRequestOtp}
                  variant={otpState.requested ? "secondary" : "primary"}
                >
                  {otpState.loading
                    ? "Sending..."
                    : otpState.requested
                      ? "Send a new code"
                      : "Send code"}
                </Button>
                <Button className="w-full sm:w-auto" onClick={() => jumpBack(4)} variant="ghost">
                  Edit details
                </Button>
              </div>
            </div>
          ) : null}

          {step === 6 ? (
            <div className="mx-auto max-w-2xl space-y-5">
              <h2 className={stepHeadingClass}>Your visit is booked</h2>

              {receipt ? (
                <dl>
                  <SummaryRow label="Doctor" value={selectedDoctorProfile?.name} />
                  <SummaryRow label="Date" value={formatDateLabel(receipt.date)} />
                  <SummaryRow
                    label="Time"
                    value={formatTimeRange(receipt.start_time, receipt.end_time)}
                  />
                  <SummaryRow label="Patient" value={receipt.name} />
                  <SummaryRow label="Phone" value={receipt.phone_number} />
                </dl>
              ) : null}

              <VisitChecklist items={selectedDoctorProfile?.visitChecklist} />

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  className={primaryButtonClass}
                  href={bookingLocation.mapUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Directions to the hospital
                </a>
                <Button className="w-full sm:w-auto" onClick={startAnotherBooking} variant="ghost">
                  Book another visit
                </Button>
              </div>
            </div>
          ) : null}
        </section>

        {step > 3 && step < 6 ? (
          <aside className={cardClass}>
            <h2 className={labelClass}>Your visit</h2>
            <dl className="mt-1">
              {[
                ["Date", selectedSummary.date],
                ["Time", selectedSummary.slot],
                ["Patient", selectedSummary.patient],
                ["Phone", selectedSummary.phone],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <SummaryRow key={label} label={label} value={value} />
                ))}
            </dl>
            {step === 5 ? <VisitChecklist items={selectedDoctorProfile?.visitChecklist} /> : null}
          </aside>
        ) : null}
      </div>
    </div>
  );
}
