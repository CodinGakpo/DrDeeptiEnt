const doctorProfile = {
  name: "Dr. Deepti Sinha",
  initials: "DS",
  credentials: "MBBS, DNB (ENT)",
  professionalTitle: "Lead Consultant ENT Surgeon",
  specialtyLine: "ENT, Ear, Nose and Sinus Care",
  previousPractice: "Senior ENT Consultant at Max Healthcare, Delhi for 17 years",
  email: "drdeeptientclinic@gmail.com",
  tagline: "Breathe Better, Live Better",
  visitChecklist: [
    "Bring old prescriptions, CT scans and hearing reports.",
    "Tell us about any medicine allergies.",
    "Arrive 5 minutes early.",
  ],
  intro:
    "ENT surgeon with 25+ years in practice: 17 at Max Healthcare, now Lead Consultant at CK Birla Hospital, Punjabi Bagh. Special interest in endoscopic sinus surgery, allergy and vertigo.",
  locations: [
    {
      name: "CK Birla Hospital",
      address: "57/41, Road No. 41, Punjabi Bagh West, New Delhi 110026 (opposite Punjabi Bagh Club)",
      phone: { label: "+91 98186 30069", href: "tel:+919818630069" },
      days: "Monday to Saturday",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=CK+Birla+Hospital+Punjabi+Bagh+New+Delhi",
      onlineBooking: true,
    },
    {
      name: "Adarsh ENT Clinic",
      address: "C-2, West Enclave, Pitampura, Delhi",
      days: "Monday to Friday",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Adarsh+ENT+Clinic+C-2+West+Enclave+Pitampura+Delhi",
      onlineBooking: false,
    },
  ],
  treatmentAreas: [
    {
      area: "Nose, sinus and allergy",
      treatments: [
        "Endoscopic sinus surgery",
        "Sinusitis and allergy treatment",
        "Nasal endoscopy",
        "Nasal polyps",
        "Septoplasty for a deviated septum",
      ],
    },
    {
      area: "Vertigo and balance",
      treatments: [
        "Vertigo testing",
        "Epley manoeuvre",
        "Vestibular rehabilitation (balance exercises)",
      ],
    },
    {
      area: "Ear and hearing",
      treatments: [
        "Microscopic ear surgery",
        "Ear discharge",
        "Hearing loss and ringing in the ear",
        "Hearing tests for children",
      ],
    },
    {
      area: "Throat, voice and neck",
      treatments: [
        "Laryngeal endoscopy (voice box check)",
        "Microlaryngeal (voice box) surgery",
        "Swallowing difficulty",
        "Parotid, submandibular and thyroid gland surgery",
        "ENT cancer screening and surgery",
      ],
    },
  ],
  symptomChecks: [
    "Your nose blocks or burns every winter when the air turns heavy, and sprays only help for a few hours.",
    "Sneezing and itchy, watery eyes come back every March and April.",
    "Facial pressure, thick discharge or a weak sense of smell has lasted more than 12 weeks.",
    "The room spins for a few seconds when you turn over in bed or look up.",
    "An ear itches, feels blocked or discharges after humid weather, cotton buds or oil.",
    "Your voice has stayed hoarse for more than three weeks.",
  ],
  trainingHighlights: [
    {
      label: "Vertigo",
      title: "Teaches other doctors how to assess it",
      detail:
        "Presented “An Algorithmic Approach to Acute Vertigo” at IAOHNS 2025, and spoke on episodic vestibular syndrome at NESCON 2025, Kolkata.",
    },
    {
      label: "Sinus surgery",
      title: "A special interest since 2006",
      detail:
        "Endoscopic sinus surgery through 17 years at Max Healthcare. Clinical observer in rhinology and skull base at UT Southwestern, 2013.",
    },
    {
      label: "Ear",
      title: "Fellowship in France",
      detail:
        "Indian Society of Otology Foreign Travel Fellow at Clinique Causse, Béziers, 2012.",
    },
    {
      label: "Textbook",
      title: "Co-author of an ENT atlas",
      detail:
        "Clinical Atlas of ENT and Head and Neck Diseases, with Dr. P. S. Saharia (Jaypee Brothers).",
    },
  ],
  timeline: [
    {
      title: "Lead Consultant ENT Surgeon",
      place: "CK Birla Hospital, Punjabi Bagh, New Delhi",
      period: "January 2024 - present",
    },
    {
      title: "Senior ENT Consultant",
      place: "Max Superspeciality Hospital Shalimar Bagh and Pitampura, Delhi",
      period: "2006 - 2024",
    },
    {
      title: "Junior and Senior Residency",
      place: "Sir Ganga Ram Hospital, New Delhi",
      period: "1999 - 2006",
    },
  ],
  education: [
    "DNB - Otorhinolaryngology and Head Neck Surgery, Sir Ganga Ram Hospital, New Delhi",
    "MBBS, Sri Krishna Medical College, Muzaffarpur",
  ],
  memberships: [
    "Association of Otolaryngologists of India",
    "Indian Society of Otology",
    "All India Rhinology Society",
  ],
  otherCredentials: [
    "Honours in Pharmacology.",
    "BLS and ACLS, American Heart Association.",
    "Journal publications: full list available on request.",
  ],
  languages: [
    "Hindi",
    "English",
    "French",
  ],
  publicAdvice: [
    {
      title: "Five ear symptoms worth a check",
      summary: "Each of these points to a different cause, so note which one you have before your visit.",
      bullets: [
        "Pain or fullness that persists: wax, infection or a eustachian tube problem.",
        "Hearing loss: get it tested early if you are older or have diabetes, high blood pressure or kidney disease.",
        "Ringing or buzzing: inner ear disease, nerve damage or a circulatory cause.",
        "Dizziness or spinning: positional vertigo, vestibular neuritis or labyrinthitis.",
        "Discharge, itching or odour: infection, a perforated eardrum or a foreign body.",
      ],
      tips: [
        "No cotton buds or oil in the ear.",
        "Keep ears dry after a bath or swim.",
        "Hearing test regularly after 50.",
      ],
    },
    {
      title: "Earphones, loud music and early hearing loss",
      summary:
        "Volume and listening time add up, and damage from noise is permanent. It can start in your twenties.",
      bullets: [
        "Keep earphones under 60 percent volume, for no more than 60 minutes at a stretch.",
        "Risk starts at around 85 decibels. At around 120, damage can be immediate.",
        "In a noisy metro or office, noise-cancelling earphones beat turning up the volume.",
        "Wear earplugs at concerts, construction sites and on factory floors.",
      ],
      tips: ["Ringing or muffled hearing after listening is a reason to get tested."],
    },
  ],
};

export function getDoctorProfileContent(doctor) {
  return {
    ...doctorProfile,
    id: doctor?.id ?? null,
    available_dates: doctor?.available_dates ?? [],
    open_slot_count: doctor?.open_slot_count ?? 0,
    appointmentLink: doctor?.id ? `/book?doctor=${doctor.id}` : "/book",
  };
}

export function getPrimaryDoctorProfile(doctors = []) {
  return getDoctorProfileContent(doctors[0]);
}
