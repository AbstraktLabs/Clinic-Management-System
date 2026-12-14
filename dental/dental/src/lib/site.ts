// src/lib/site.ts
// Purpose: single source of clinic details used by the public site (nav, contact, footer, FAQ).
// Replace the placeholder values marked TODO with the clinic's confirmed details.

export const site = {
  name: "Chitwan Dental Home",
  shortName: "chitwan",
  subtitle: "DENTAL HOME",
  city: "Bharatpur",
  addressLines: ["Bharatpur, Chitwan", "Nepal"],
  mapQuery: "Bharatpur, Chitwan, Nepal",
  // TODO: confirm the clinic phone number.
  phoneDisplay: "+977 56-000000",
  phoneHref: "tel:+97756000000",
  // TODO: confirm opening hours.
  hours: ["Sun–Fri: 9am to 6pm", "Sat: 10am to 2pm"],
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Treatments", href: "/#services" },
    { label: "Dentists", href: "/#dentist" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ],
};
