import { Landing, meta } from "../../components/Shared";

export const metadata = meta(
  "Furniture Delivery Auckland | Metro Movers",
  "Furniture delivery services in Auckland from Metro Movers. Single items, store purchases and full furniture loads collected, handled with care and delivered across Auckland, New Zealand.",
  "/furniture-delivery",
  "/img/photos/2.webp"
);

const d = {
  eyebrow: "Furniture Delivery Auckland",
  title: "Furniture Delivery Services in Auckland",
  lead: "Bought new furniture or need items delivered across Auckland? Metro Movers collects, transports and delivers furniture — from a single sofa to a full load — with careful handling from pickup to placement.",
  bullets: [
    "Single-item and full-load furniture delivery",
    "Careful wrapping and handling of furniture in transit",
    "Pickup from homes, stores, warehouses and storage",
    "Serving Auckland and surrounding areas",
  ],
  image: "/img/photos/2.webp",
  imageAlt: "Metro Movers furniture delivery service in Auckland",
  cta2: "WhatsApp Us",
  trust: [
    ["01", "Pickup details"],
    ["02", "Items to deliver"],
    ["03", "Access information"],
    ["04", "Preferred delivery date"],
  ],
  servicesTitle: "Furniture Delivery Services",
  services: [
    ["Single Item Delivery", "Delivery for single furniture items such as sofas, beds, tables and wardrobes between homes, stores and storage."],
    ["Store & Online Purchases", "Collection and delivery of furniture bought from stores, showrooms and online sellers, arranged around your delivery window."],
    ["Furniture Handling", "Furniture wrapped and secured for transport, with care taken around stairs, doorways and tight access."],
    ["Room Placement", "Let us know where items need to go at the delivery address so placement can be planned in advance."],
    ["Bulky & Heavy Items", "Tell us about large or heavy items such as cabinets, benchtops or gym equipment when requesting your quote."],
    ["Special Requirements", "Mention fragile finishes, antiques or difficult access when requesting your delivery quote."],
  ],
  priceTitle: "What affects your delivery cost",
  priceText:
    "Every delivery is different. The quote can depend on the items being delivered, locations, access conditions and the requirements of the job.",
  priceLink: ["/pricing", "See full pricing"],
  priceList: [
    "Pickup and delivery locations",
    "Number and size of items",
    "Stairs, parking and access conditions",
    "Wrapping or preparation required",
    "Preferred delivery date",
    "Any additional requirements you mention in advance",
  ],
  stepsTitle: "How it works",
  steps: [
    ["Tell us about your delivery", "Send your quote request with the pickup and delivery locations, the items involved and your preferred date."],
    ["Share the details", "Let us know about stairs, access conditions, item sizes and any special handling requirements."],
    ["Review your quote", "Your delivery requirements can be reviewed so the quote reflects the details you provide."],
    ["Confirm your delivery", "Once the details and date are confirmed, your furniture can be collected and delivered as planned."],
  ],
  reviewsTitle: "What customers say",
  reviews: [
    ["The guys were legends! Bench top was far heavier than I was told, this wasn't a problem, they strapped on their weight belts and got it done. They even wanted to sweep up!", "Daniel", "Auckland · Storage move"],
    ["Very professional service. The communication and customisation was superior so it was worth it to pay a little more. Moving is stressful enough without mover surprises.", "Chris", "Auckland · 2 bedroom apartment move"],
    ["Extremely efficient bunch of guys. Had our 2 bedroom apartment moved swiftly. Awesome communication and customer service.", "Fumi", "Auckland · 2 bedroom apartment move"],
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    ["How much does furniture delivery cost in Auckland?", "The cost depends on the pickup and delivery locations, the number and size of items, access conditions and other requirements. Contact Metro Movers with your details to request a quote."],
    ["Can you deliver a single item?", "Yes. Single-item deliveries such as a sofa, bed or dining table can be arranged — share the item details and both addresses when requesting your quote."],
    ["Can you collect furniture I bought from a store or online?", "Yes. Provide the store or seller pickup details and your delivery address, and mention any collection time window when requesting your quote."],
    ["Do you wrap furniture for delivery?", "Furniture is wrapped and secured for transport. Mention delicate finishes or fragile items in advance so they can be handled appropriately."],
    ["Which areas do you cover?", "Metro Movers provides furniture delivery in Auckland and surrounding areas, and long distance delivery can be discussed for other locations in New Zealand."],
    ["What information do you need for a quote?", "Provide the pickup and delivery locations, a list of the items, their approximate sizes, access conditions and your preferred delivery date."],
  ],
  areaTitle: "Furniture Delivery in Auckland",
  areaText:
    "Contact Metro Movers about your furniture delivery in Auckland, whether it is a single item across town or a full load delivered to your home or business.",
  chips: ["Auckland", "Furniture Delivery", "Single Item Delivery", "Furniture Moving", "Store Delivery", "Bulky Items", "Residential Delivery", "Metro Movers", "New Zealand"],
  ctaTitle: "Ready to arrange your furniture delivery?",
  ctaText: "Request a quote with your pickup location, delivery address, items and preferred date.",
  serviceType: "Furniture delivery",
  serviceName: "Furniture Delivery Services in Auckland",
  serviceDescription: "Furniture delivery services in Auckland from Metro Movers.",
  serviceArea: "Auckland",
};

export default function Page() {
  return <Landing d={d} />;
}
