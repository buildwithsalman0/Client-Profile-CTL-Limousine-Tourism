export const contactData = {
  hero: {
    eyebrow: "Contact Us",
    title: "We're Here to\nServe You",
    subtitle:
      "Reach out to our team for reservations, inquiries, or bespoke travel experiences across the UAE.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1920&q=80",
    imageAlt: "Luxury black limousine ready for service",
  },

  infoCards: [
    {
      icon: "phone" as const,
      label: "Call Us",
      value: "+971 56 847 2161",
      link: "tel:+971568472161",
      description: "Available around the clock",
    },
    {
      icon: "whatsapp" as const,
      label: "WhatsApp",
      value: "+971 56 847 2161",
      link: "https://wa.me/971568472161",
      description: "Quick response guaranteed",
    },
    {
      icon: "email" as const,
      label: "Email Us",
      value: "ctllimousinetourism@gmail.com",
      link: "mailto:ctllimousinetourism@gmail.com",
      description: "We reply within 2 hours",
    },
    {
      icon: "location" as const,
      label: "Our Office",
      value: "Tourist Club Area, Abu Dhabi",
      link: "#location",
      description: "Next to Dana Hotel",
    },
  ],

  services: [
    "Airport Transfer",
    "City Tour",
    "Corporate Travel",
    "Wedding Chauffeur",
    "VIP Event Transfer",
    "Intercity Travel",
    "Hourly Hire",
    "Other",
  ],

  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
    { days: "Saturday – Sunday", time: "9:00 AM – 8:00 PM" },
    { days: "VIP & Emergency", time: "Available 24 / 7" },
  ],

  address: {
    building: "Madeena Supermarket Building, 3rd Floor",
    area: "Al Zahiya – Tourist Club Area",
    landmark: "Next to Dana Hotel",
    city: "Abu Dhabi, United Arab Emirates",
  },
};
