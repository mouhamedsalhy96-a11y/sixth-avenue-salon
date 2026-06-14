export const business = {
  name: "6th Avenue Hair & Beauty",
  address: "18 New Market St, Ulverston, Cumbria LA12 7LN",
  phone: "01229 318017",
  rating: "5.0",
  reviewsCount: 5,
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=18+New+Market+St+Ulverston+Cumbria+LA12+7LN",
  facebookUrl: "https://www.facebook.com/6thAvenue21/",
  openingHours: [
    { day: "Monday", hours: "09:00–17:00" },
    { day: "Tuesday", hours: "09:00–17:00" },
    { day: "Wednesday", hours: "09:00–17:00" },
    { day: "Thursday", hours: "09:00–17:00" },
    { day: "Friday", hours: "09:00–17:00" },
    { day: "Saturday", hours: "Closed" },
    { day: "Sunday", hours: "Closed" },
  ],
};

export const services = [
  {
    title: "Hair Styling",
    description:
      "Professional cuts, blow dries, hair ups, wedding hair and everyday styling.",
    items: ["Haircuts", "Blow dry", "Hair ups", "Wedding hair", "Children’s cuts"],
  },
  {
    title: "Colour Services",
    description:
      "Beautiful colour work including highlights, balayage and full colour transformations.",
    items: ["Hair colouring", "Balayage", "Highlights", "Colour refresh"],
  },
  {
    title: "Nails",
    description:
      "Fresh, clean and creative nail services with elegant finishes and seasonal designs.",
    items: ["Acrylic nails", "Gel overlay", "Nail art"],
  },
  {
    title: "Brows & Lashes",
    description: "Defined brows and lifted lashes for a polished beauty finish.",
    items: [
      "Brow lamination",
      "Brow shaping",
      "HD brows",
      "Lash extensions",
      "Lash lift",
    ],
  },
  {
    title: "Aesthetics",
    description:
      "Beauty and aesthetics treatments designed for a fresh, polished and confident finish.",
    items: ["Lip filler", "Aesthetics", "Callus peel"],
  },
  {
    title: "Makeup & Occasions",
    description:
      "Makeup and styling for special occasions, events and wedding appointments.",
    items: ["Makeup", "Wedding hair", "Hair ups"],
  },
  {
    title: "Barbering",
    description:
      "Clean barbering services for sharp, practical and easy-to-maintain styles.",
    items: ["Barbering", "Cutting", "Styling"],
  },
];

export const reviews = [
  {
    name: "Claire Williams",
    text: "Great results every time from Sarah, good advise re caring for hair and keeping style fresh. Would highly recommend. Also the best drinks whilst getting pampered.",
    service: "Hair styling",
  },
  {
    name: "Lisa Grave",
    text: "Excellent haircut by Gill. Left feeling lighter than air after a very good haircut. Thank you and highly recommend x",
    service: "Haircut",
  },
  {
    name: "Paula Herbert",
    text: "Lovely new shop and still the best staff",
    service: "Salon experience",
  },
  {
    name: "Sharon Piper",
    text: "Highly rated colour service.",
    service: "Hair colouring",
  },
  {
    name: "Lauren Harrison",
    text: "Five-star local review.",
    service: "Beauty salon",
  },
];

export const galleryImages = [
  {
    src: "/images/blonde-waves.png",
    alt: "Soft blonde wavy hair styling result",
    title: "Soft Blonde Waves",
    category: "Hair",
    featured: true,
  },
  {
    src: "/images/colourful-nails.png",
    alt: "Colourful nail art with bright French tips",
    title: "Creative Nail Art",
    category: "Nails",
    featured: true,
  },
  {
    src: "/images/hair-transformation.png",
    alt: "Brows transformation before and after result",
    title: "Brows Transformation",
    category: "Brows",
    featured: true,
  },
  {
    src: "/images/brows-lashes.png",
    alt: "Brow and lash beauty treatment result",
    title: "Brows & Lashes",
    category: "Brows & Lashes",
    featured: false,
  },
  {
    src: "/images/lip-filler.png",
    alt: "Lip filler before and after aesthetics result",
    title: "Lip Filler Result",
    category: "Aesthetics",
    featured: true,
  },
  {
    src: "/images/gallery-1.png",
    alt: "Butterfly nail art result",
    title: "Butterfly Nail Art",
    category: "Nails",
    featured: false,
  },
  {
    src: "/images/gallery-2.png",
    alt: "Sleek blonde hair colour result",
    title: "Sleek Blonde Finish",
    category: "Hair",
    featured: false,
  },
  {
    src: "/images/gallery-3.png",
    alt: "Long blonde wavy hair styling result",
    title: "Long Blonde Waves",
    category: "Hair",
    featured: false,
  },
];

export const homeGalleryImages = galleryImages.filter((image) => image.featured);

export const bookingServices = [
  "Haircut",
  "Blow dry",
  "Hair colouring",
  "Balayage",
  "Highlights",
  "Wedding hair",
  "Children’s cut",
  "Hair up",
  "Barbering",
  "Acrylic nails",
  "Gel overlay",
  "Brow lamination",
  "Brow shaping",
  "HD brows",
  "Lash extensions",
  "Lash lift",
  "Makeup",
  "Lip filler",
  "Aesthetics",
  "Callus peel",
  "Other",
];