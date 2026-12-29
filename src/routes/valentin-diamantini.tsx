import { createFileRoute } from "@tanstack/react-router";
import { ValentinDiamantiniPage } from "@/components/site/valentin-diamantini";

const TITLE = "Valentin Diamantini, diététicien-nutritionniste à Metz : parcours et diplômes";
const DESCRIPTION =
  "Parcours, diplômes et expertises de Valentin Diamantini, diététicien à Metz : hôpital Robert Schuman, obésité/TMO, MICI, oncologie et nutrition du sport.";
const URL = "https://diamantini-nutrition.fr/valentin-diamantini/";

const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://diamantini-nutrition.fr/valentin-diamantini/#profilepage",
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "fr-FR",
      dateCreated: "2026-12-28T15:00:00+01:00",
      dateModified: "2026-12-28T15:00:00+01:00",
      isPartOf: { "@id": "https://diamantini-nutrition.fr/#website" },
      about: { "@id": "https://diamantini-nutrition.fr/#valentin" },
      mainEntity: { "@id": "https://diamantini-nutrition.fr/#valentin" },
      breadcrumb: { "@id": "https://diamantini-nutrition.fr/valentin-diamantini/#breadcrumb" },
    },
    {
      "@type": "Person",
      "@id": "https://diamantini-nutrition.fr/#valentin",
      name: "Valentin Diamantini",
      givenName: "Valentin",
      familyName: "Diamantini",
      jobTitle: "Diététicien-nutritionniste",
      url: URL,
      identifier: { "@type": "PropertyValue", propertyID: "RPPS", value: "10007715815" },
      worksFor: { "@id": "https://diamantini-nutrition.fr/#cabinet" },
      affiliation: [
        {
          "@type": "Organization",
          name: "CREPS de Lorraine",
          alternateName: "CREPS de Nancy",
          url: "https://www.creps-nancy.fr/creps.equipe",
        },
        { "@type": "Organization", name: "Ligue contre le cancer, comité de Moselle" },
        { "@type": "Organization", name: "Pôle France Aviron" },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "IUT Nancy-Brabois, Université de Lorraine" },
        { "@type": "CollegeOrUniversity", name: "Université Paris-Descartes" },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "DUT Génie biologique, option Diététique",
          credentialCategory: "Diplôme d'État",
          dateCreated: "2018",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "IUT Nancy-Brabois, Université de Lorraine" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Diplôme interuniversitaire Nutrition clinique et métabolisme",
          credentialCategory: "Diplôme interuniversitaire",
          dateCreated: "2020",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Université Paris-Descartes" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Éducation thérapeutique du patient (ETP), 40 heures, niveau 1",
          recognizedBy: { "@type": "Organization", name: "GRIEPS" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Formation MICI",
          recognizedBy: { "@type": "Organization", name: "Association François Aupetit" },
        },
      ],
      knowsAbout: [
        "Diététique",
        "Nutrition clinique",
        "Nutrition clinique et métabolisme",
        "Perte de poids",
        "Surpoids",
        "Obésité",
        "Traitement médicamenteux de l'obésité (TMO)",
        "Chirurgie bariatrique",
        "Diététique comportementale",
        "Troubles du comportement alimentaire (TCA)",
        "Alimentation émotionnelle",
        "Troubles digestifs",
        "Syndrome de l'intestin irritable (SII)",
        "Maladies inflammatoires chroniques de l'intestin (MICI)",
        "Maladie de Crohn",
        "Rectocolite hémorragique",
        "Maladie cœliaque",
        "Reflux gastro-œsophagien",
        "Chirurgie digestive",
        "Nutrition périopératoire",
        "Oncologie",
        "Nutrition et cancer",
        "Dénutrition",
        "Diabète",
        "Maladies chroniques",
        "Allergies et intolérances alimentaires",
        "Accompagnement nutritionnel des enfants et adolescents",
        "TDAH (trouble déficit de l'attention avec ou sans hyperactivité)",
        "TSA (trouble du spectre de l'autisme)",
        "Éducation thérapeutique du patient",
        "Équilibre alimentaire",
        "Santé au travail",
        "Nutrition du sport",
        "Nutrition du sportif de haut niveau",
        "Hydratation du sportif",
        "Compléments alimentaires chez le sportif",
      ],
      subjectOf: [
        {
          "@type": "WebPage",
          name: 'MICI Tour " Maladie de Crohn & RCH " Metz',
          url: "https://www.afa.asso.fr/locations/mici-tour-maladie-de-crohn-rch-metz/",
          publisher: { "@type": "Organization", name: "Association François Aupetit (afa Crohn RCH France)" },
        },
        {
          "@type": "PodcastEpisode",
          name: "Ep 1. Parlons dénutrition avec Valentin Diamantini",
          url: "https://podcast.ausha.co/a-table-contre-le-cancer/ep-1-parlons-denutrition-avec-valentin-diamantini",
          datePublished: "2024-11-13",
          partOfSeries: { "@type": "PodcastSeries", name: "À table contre le cancer !" },
          publisher: { "@type": "Organization", name: "OncAdvice" },
        },
        {
          "@type": "NewsArticle",
          headline: 'Saint-Avold : l\'entreprise Ursa conclut sa première "Quinzaine santé/sécurité"',
          url: "https://www.republicain-lorrain.fr/economie/2021/10/22/saint-avold-l-entreprise-ursa-conclut-sa-premiere-quinzaine-sante-securite",
          datePublished: "2021-10-22",
          publisher: { "@type": "Organization", name: "Le Républicain Lorrain" },
        },
      ],
      sameAs: [
        "https://www.strongdiet-nutrition.com/a-propos/",
        "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
        "https://www.madietenligne.fr/annuaire/valentin-diamantini",
        "https://www.linkedin.com/in/valentin-diamantini/",
      ],
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://diamantini-nutrition.fr/#cabinet",
      name: "Diamantini Nutrition",
      url: "https://diamantini-nutrition.fr/",
      founder: { "@id": "https://diamantini-nutrition.fr/#valentin" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://diamantini-nutrition.fr/valentin-diamantini/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://diamantini-nutrition.fr/" },
        { "@type": "ListItem", position: 2, name: "Valentin Diamantini", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://diamantini-nutrition.fr/valentin-diamantini/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Qui est Valentin Diamantini ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Valentin Diamantini est diététicien-nutritionniste à Metz (RPPS 10007715815). Diplômé de l'IUT Nancy-Brabois et titulaire d'un diplôme interuniversitaire de nutrition clinique et métabolisme de l'Université Paris-Descartes, il a exercé en milieu hospitalier de 2018 à 2023 avant d'ouvrir son cabinet libéral à Metz en 2021. Il assure des consultations pour la Ligue contre le cancer, comité de Moselle, depuis 2021, et il est l'un des diététiciens-nutritionnistes référents du CREPS de Lorraine.",
          },
        },
        {
          "@type": "Question",
          name: "Valentin Diamantini accompagne-t-il l'obésité et les TMO à Metz ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. À son cabinet de Metz, il accompagne le surpoids et l'obésité, y compris sous traitement médicamenteux de l'obésité (TMO), en équipe pluridisciplinaire. Il fait partie des premiers diététiciens en libéral à travailler dans le relais ville-hôpital sur la prise en charge du surpoids, de l'obésité et des TMO, dès leur sortie. À l'hôpital Robert Schuman, il a animé des ateliers collectifs et assuré des consultations post-opératoires en chirurgie bariatrique.",
          },
        },
        {
          "@type": "Question",
          name: "Valentin Diamantini prend-il en charge les troubles digestifs et les MICI ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. Il accompagne le syndrome de l'intestin irritable, la colopathie fonctionnelle, le reflux, les MICI (maladie de Crohn, rectocolite hémorragique) et la maladie cœliaque. À l'hôpital Robert Schuman, il a élaboré des recommandations et protocoles nutritionnels en gastro-entérologie, notamment pour la maladie de Crohn, la RCH et les pancréatites. Il a aussi suivi une formation MICI auprès de l'Association François Aupetit.",
          },
        },
        {
          "@type": "Question",
          name: "Quelle est la différence entre Diamantini Nutrition et StrongDiet ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Diamantini Nutrition est l'activité de diététique de Valentin Diamantini à Metz : perte de poids, troubles digestifs, troubles du comportement alimentaire, maladies chroniques et santé au travail. StrongDiet est sa marque dédiée à la nutrition du sport, pour les sportifs et les athlètes de haut niveau.",
          },
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/valentin-diamantini")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: URL },
      { property: "og:image", content: "https://diamantini-nutrition.fr/og.jpg" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(profile) }],
  }),
  component: ValentinDiamantiniPage,
});
