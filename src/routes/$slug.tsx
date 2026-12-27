import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage, getServicePage } from "@/components/site/service-page";

function poidsFaq(blocks: { type: string; text?: string; id?: string }[]) {
  const mainEntity: {
    "@type": "Question";
    name: string;
    acceptedAnswer: { "@type": "Answer"; text: string };
  }[] = [];
  let inFaq = false;
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "h2") {
      inFaq = block.id === "faq";
      continue;
    }
    if (!inFaq || block.type !== "h3" || !block.text) continue;
    const answer = blocks[i + 1];
    if (answer?.type === "p" && answer.text) {
      mainEntity.push({
        "@type": "Question",
        name: block.text,
        acceptedAnswer: { "@type": "Answer", text: answer.text },
      });
    }
  }
  return mainEntity;
}

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    const url = `https://diamantini-nutrition.fr/${loaderData?.slug}/`;
    const ogTitle = loaderData?.title;
    const ogDescription = loaderData?.description;
    const faq =
      loaderData?.slug === "perte-de-poids" ? poidsFaq(loaderData.blocks) : [];
    return {
      meta: [
        { title: loaderData?.title },
        { name: "description", content: loaderData?.description },
        { property: "og:title", content: ogTitle },
        { property: "og:description", content: ogDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: "https://diamantini-nutrition.fr/og.jpg" },
        { property: "og:locale", content: "fr_FR" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: ogTitle },
        { name: "twitter:description", content: ogDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: loaderData
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Accueil", item: "https://diamantini-nutrition.fr/" },
                  { "@type": "ListItem", position: 2, name: loaderData.crumb, item: url },
                ],
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "MedicalWebPage",
                about: loaderData.crumb,
                publisher: { "@id": "https://diamantini-nutrition.fr/#cabinet" },
              }),
            },
            ...(faq.length
              ? [
                  {
                    type: "application/ld+json",
                    children: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: faq,
                    }),
                  },
                ]
              : []),
          ]
        : [],
    };
  },
  component: function ServiceRoute() {
    const page = Route.useLoaderData();
    return <ServicePage page={page} />;
  },
});
