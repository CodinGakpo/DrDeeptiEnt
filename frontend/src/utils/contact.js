export const clinicPhone = { label: "+91 87968 08081", href: "tel:+918796808081" };

export function getWhatsappLink(message = "Hi, I would like to enquire about an appointment") {
  return `https://wa.me/918796808081?text=${encodeURIComponent(message)}`;
}
