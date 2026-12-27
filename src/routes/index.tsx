import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home-page";
import { faqs } from "@/data/site";

const TITLE = "Diététicien nutritionniste à Metz | Diamantini Nutrition";
const DESCRIPTION =
  "Valentin Diamantini, diététicien nutritionniste à Metz : perte de poids, troubles digestifs, TCA. Consultation 60 €, au cabinet ou en téléconsultation.";
const URL = "https://diamantini-nutrition.fr/";

const cabinet = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://diamantini-nutrition.fr/#cabinet",
  name: "Diamantini Nutrition",
  alternateName: "Valentin Diamantini, diététicien nutritionniste à Metz",
  url: URL,
  image: "https://diamantini-nutrition.fr/og.jpg",
  logo: "https://diamantini-nutrition.fr/media/diamantini-nutrition-logo.png",
  telephone: "+33782593110",
  email: "diamantini.nutrition@gmail.com",
  priceRange: "60 €",
  medicalSpecialty: "https://schema.org/DietNutrition",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5 rue Xavier Roussel",
    postalCode: "57050",
    addressLocality: "Metz",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.131063,
    longitude: 6.140436,
  },
  areaServed: [
    "Metz",
    "Montigny-lès-Metz",
    "Le Ban-Saint-Martin",
    "Longeville-lès-Metz",
    "Marly",
    "Woippy",
    "Saint-Julien-lès-Metz",
    "Moulins-lès-Metz",
    "Moselle",
    "Grand Est",
  ],
  sameAs: [
    "https://www.google.com/maps?cid=3171788461368867703",
    "https://www.pagesjaunes.fr/pros/60804095",
    "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
    "https://www.madietenligne.fr/annuaire/valentin-diamantini",
    "https://www.strongdiet-nutrition.com/",
  ],
  founder: {
    "@type": "Person",
    name: "Valentin Diamantini",
    jobTitle: "Diététicien-nutritionniste",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "RPPS",
      value: "10007715815",
    },
    sameAs: [
      "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
      "https://www.madietenligne.fr/annuaire/valentin-diamantini",
      "https://www.strongdiet-nutrition.com/",
    ],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Diamantini Nutrition",
  url: URL,
  publisher: { "@id": "https://diamantini-nutrition.fr/#cabinet" },
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: "https://diamantini-nutrition.fr/og.jpg" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(cabinet) },
      { type: "application/ld+json", children: JSON.stringify(website) },
      { type: "application/ld+json", children: JSON.stringify(faqPage) },
    ],
  }),
  component: HomePage,
});
