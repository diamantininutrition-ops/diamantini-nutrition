import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

const DOCTOLIB = "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini";
const STRONGDIET = "https://www.strongdiet-nutrition.com/";

const linkClass = "font-semibold text-link underline decoration-link underline-offset-2";

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function Int({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}

const faqs = [
  {
    q: "Qui est Valentin Diamantini ?",
    a: "Valentin Diamantini est diététicien-nutritionniste à Metz (RPPS 10007715815). Diplômé de l'IUT Nancy-Brabois et titulaire d'un diplôme interuniversitaire de nutrition clinique et métabolisme de l'Université Paris-Descartes, il a exercé en milieu hospitalier de 2018 à 2023 avant d'ouvrir son cabinet libéral à Metz en 2021. Il assure des consultations pour la Ligue contre le cancer, comité de Moselle, depuis 2021, et il est l'un des diététiciens-nutritionnistes référents du CREPS de Lorraine.",
  },
  {
    q: "Valentin Diamantini accompagne-t-il l'obésité et les TMO à Metz ?",
    a: "Oui. À son cabinet de Metz, il accompagne le surpoids et l'obésité, y compris sous traitement médicamenteux de l'obésité (TMO), en équipe pluridisciplinaire. Il fait partie des premiers diététiciens en libéral à travailler dans le relais ville-hôpital sur la prise en charge du surpoids, de l'obésité et des TMO, dès leur sortie. À l'hôpital Robert Schuman, il a animé des ateliers collectifs et assuré des consultations post-opératoires en chirurgie bariatrique.",
  },
  {
    q: "Valentin Diamantini prend-il en charge les troubles digestifs et les MICI ?",
    a: "Oui. Il accompagne le syndrome de l'intestin irritable, la colopathie fonctionnelle, le reflux, les MICI (maladie de Crohn, rectocolite hémorragique) et la maladie cœliaque. À l'hôpital Robert Schuman, il a élaboré des recommandations et protocoles nutritionnels en gastro-entérologie, notamment pour la maladie de Crohn, la RCH et les pancréatites. Il a aussi suivi une formation MICI auprès de l'Association François Aupetit.",
  },
  {
    q: "Quelle est la différence entre Diamantini Nutrition et StrongDiet ?",
    a: "Diamantini Nutrition est l'activité de diététique de Valentin Diamantini à Metz : perte de poids, troubles digestifs, troubles du comportement alimentaire, maladies chroniques et santé au travail. StrongDiet est sa marque dédiée à la nutrition du sport, pour les sportifs et les athlètes de haut niveau.",
  },
];

export function ValentinDiamantiniPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="bg-paper text-ink">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:py-20">
          <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
            <a href="/" className={linkClass}>
              Accueil
            </a>
            <span aria-hidden> › </span>
            <span>Valentin Diamantini</span>
          </nav>
          <h1 className="font-calibri mt-5 text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Valentin Diamantini, diététicien-nutritionniste à Metz : parcours et diplômes
          </h1>
          <p className="mt-6 text-lg leading-8">
            Valentin Diamantini est diététicien-nutritionniste à Metz. Diplômé de l'IUT Nancy-Brabois et titulaire
            d'un diplôme interuniversitaire de nutrition clinique et métabolisme de l'Université Paris-Descartes, il a
            exercé plusieurs années en milieu hospitalier avant d'ouvrir son cabinet libéral à Metz en 2021. Il assure
            des consultations pour la Ligue contre le cancer, comité de Moselle, depuis 2021, et il est l'un des
            diététiciens-nutritionnistes référents du CREPS de Lorraine. Son activité de nutrition du sport est
            développée sous la marque StrongDiet.
          </p>

          <aside className="mt-10 rounded-3xl bg-mint px-6 py-7 sm:px-8">
            <p className="text-lg font-bold">Encadré : en bref</p>
            <ul className="mt-4 space-y-2 leading-7">
              <li>
                <strong>Nom</strong> : Valentin Diamantini
              </li>
              <li>
                <strong>Profession</strong> : diététicien-nutritionniste, diplômé d'État
              </li>
              <li>
                <strong>Numéro RPPS</strong> : 10007715815
              </li>
              <li>
                <strong>Cabinet</strong> : 5 rue Xavier Roussel, 57050 Metz
              </li>
              <li>
                <strong>Consultations</strong> : au cabinet ou en téléconsultation
              </li>
              <li>
                <strong>Téléphone</strong> :{" "}
                <a href="tel:+33782593110" className={linkClass}>
                  07 82 59 31 10
                </a>
              </li>
              <li>
                <strong>E-mail</strong> :{" "}
                <a href="mailto:diamantini.nutrition@gmail.com" className={linkClass}>
                  diamantini.nutrition@gmail.com
                </a>
              </li>
              <li>
                <strong>Rendez-vous</strong> : <Ext href={DOCTOLIB}>Doctolib</Ext>
              </li>
              <li>
                <strong>Nutrition du sport</strong> : <Ext href={STRONGDIET}>StrongDiet</Ext>
              </li>
            </ul>
          </aside>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Parcours professionnel</h2>
          <h3 className="mt-8 text-xl font-bold">Expérience hospitalière (2018-2023)</h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
            <li>
              <strong>2018-2019</strong> : diététicien conseil, prestataire de nutrition à domicile (HOMEPERF). Suivi
              nutritionnel à domicile de patients atteints de cancers ou de maladies chroniques graves, nutrition
              entérale et parentérale, complémentation orale, coordination de la prise en charge de l'hôpital vers le
              domicile.
            </li>
            <li>
              <strong>2019</strong> : diététicien hospitalier au Centre Hospitalier de Lunéville. Services de chirurgie
              digestive, de médecine et d'oncologie, suivi des troubles nutritionnels liés aux traitements oncologiques,
              réévaluation de la prise en charge de la dénutrition en oncologie.
            </li>
            <li>
              <strong>2019-2023</strong> : diététicien à l'hôpital Robert Schuman (UNEOS), Metz, en chirurgie digestive,
              hépato-gastro-entérologie, oncologie et chirurgie bariatrique.
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Préparation périopératoire et élaboration de recommandations nutritionnelles en chirurgie digestive
                  pour les patients atteints de pathologies intestinales, gastriques, des voies biliaires, pancréatiques
                  et hépatiques.
                </li>
                <li>Implication dans la recherche clinique autour de ces recommandations.</li>
                <li>
                  Élaboration de recommandations et protocoles nutritionnels en gastro-entérologie, notamment pour la
                  maladie de Crohn, la rectocolite hémorragique (RCH) et les pancréatites.
                </li>
                <li>Chirurgie bariatrique : animation d'ateliers collectifs et consultations post-opératoires.</li>
                <li>Dépistage de la dénutrition et accompagnement en oncologie.</li>
                <li>
                  Participation au développement de la réhabilitation améliorée après chirurgie (RAAC) en chirurgie
                  digestive, avec les chirurgiens, les anesthésistes-réanimateurs et les services.
                </li>
                <li>
                  Mise à jour des recommandations diététiques hospitalières, avec un focus sur les chirurgies
                  carcinologiques.
                </li>
              </ul>
            </li>
          </ul>

          <h3 className="mt-8 text-xl font-bold">Cabinet libéral à Metz (depuis 2021)</h3>
          <p className="mt-4 leading-8">
            Depuis 2021, Valentin Diamantini exerce en libéral à Metz, au cabinet du 5 rue Xavier Roussel. Il y reçoit
            des adultes, des enfants, des adolescents et des personnes âgées, pour une perte de poids, des troubles
            digestifs, des troubles du comportement alimentaire ou une maladie chronique.
          </p>
          <p className="mt-4 leading-8">
            Il fait partie des premiers diététiciens en libéral à travailler dans le relais ville-hôpital sur la prise
            en charge du surpoids, de l'obésité et des traitements médicamenteux de l'obésité (TMO), dès leur sortie.
            Son accompagnement associe gestion comportementale de l'alimentation et prise en soin du surpoids et de
            l'obésité, dans un cadre médical pluridisciplinaire avec des structures spécialisées dans l'obésité.
          </p>

          <h3 className="mt-8 text-xl font-bold">Ligue contre le cancer, comité de Moselle (depuis 2021)</h3>
          <p className="mt-4 leading-8">
            Depuis 2021, Valentin Diamantini assure des consultations diététiques pour la Ligue contre le cancer,
            comité de Moselle. Il intervient aussi dans le cadre d'ateliers et de cours de cuisine, et accompagne la
            dénutrition liée au cancer.
          </p>

          <h3 className="mt-8 text-xl font-bold">DITEP de Lorry-lès-Metz (jusqu'en juin 2026)</h3>
          <p className="mt-4 leading-8">
            Diététicien au DITEP de Lorry-lès-Metz (CMSEA), sous convention, jusqu'en juin 2026. Il y est intervenu
            auprès d'enfants et d'adolescents présentant un TDAH (trouble déficit de l'attention avec ou sans
            hyperactivité), un TSA (trouble du spectre de l'autisme) ou des troubles de l'opposition. Ses missions
            comprenaient des consultations de jeunes, le travail sur les menus, un travail en binôme avec
            l'infirmière, ainsi que des conseils et des changements dans le dispositif. En décembre 2023, il y a animé
            une formation sur la néophobie alimentaire chez l'enfant, devant les équipes éducatives, médicales et
            paramédicales.
          </p>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Diplômes et formations</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
            <li>DUT Génie biologique, option Diététique, IUT Nancy-Brabois, Université de Lorraine.</li>
            <li>
              diplôme interuniversitaire Nutrition clinique et métabolisme, Université Paris-Descartes. Formation
              dédiée aux pathologies complexes et graves : pathologies digestives et hépatiques complexes, diabètes
              complexes, cas très complexes d'obésité et de surpoids avec troubles métaboliques et endocriniens
              associés, chirurgie bariatrique complexe.
            </li>
            <li>Formation MICI, Association François Aupetit.</li>
            <li>Éducation thérapeutique du patient (ETP), 40 heures, niveau 1, GRIEPS.</li>
            <li>Programme Life Long Learning (LLL) de l'ESPEN.</li>
            <li>DIU Nutrition et Activités Physiques et Sportives (NAPS), Université de Reims Champagne-Ardenne.</li>
          </ul>
          <h3 className="mt-8 text-xl font-bold">Formation continue</h3>
          <p className="mt-4 leading-8">
            Valentin Diamantini actualise régulièrement ses pratiques par des séminaires, colloques et modules de
            formation en ligne, en français et en anglais, notamment sur les pathologies métaboliques (obésité,
            surpoids, TMO), la gestion des TCA, les thérapies cognitivo-comportementales (TCC), la thérapie
            d'acceptation et d'engagement (ACT) et la nutrition du sport :
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
            <li>
              <strong>EASO (European Association for the Study of Obesity)</strong> : séminaires COMs sur l'algorithme
              européen de prise en charge de l'obésité, l'entretien motivationnel centré sur la personne (sans
              stigmatisation) et le lien entre obésité et stéatose hépatique métabolique (MASLD).
            </li>
            <li>
              <strong>EASO et WONCA Europe</strong> : webinaire World Obesity Day Europe sur la prise en charge
              pluridisciplinaire de l'obésité, les approches comportementales et les traitements médicamenteux (GLP-1).
            </li>
            <li>
              <strong>Obesity Canada</strong> : modules de formation en ligne sur l'entretien de changement de
              comportement dans l'obésité, ainsi que sur la santé mentale et les interventions psychologiques dans la
              prise en charge de l'obésité.
            </li>
            <li>
              <strong>The Obesity Society</strong> : séminaire <em>Clinical Insights for Obesity Management</em>{" "}
              (définition clinique du Lancet, sémaglutide, tirzépatide et prise en charge globale de l'obésité).
            </li>
            <li>
              <strong>World Obesity Federation (programme SCOPE E-Learning)</strong> : modules sur la régulation du
              poids corporel, la perte de poids durable et les comorbidités de l'obésité.
            </li>
            <li>
              <strong>ASN (American Society for Nutrition)</strong> : séminaires sur les protéines alimentaires, la
              satiété, la régulation du poids corporel et la santé métabolique (
              <em>The State of the Science of Protein, Satiety, and Body Weight</em> ;{" "}
              <em>What's New in Dietary Protein? Optimal Intakes for Metabolic Health and Beyond</em>).
            </li>
            <li>
              <strong>Santé Académie (Pr Claire Carette, AP-HP)</strong> : webinaire sur la prise en charge
              médicamenteuse de l'obésité.
            </li>
            <li>
              <strong>FFAB (Fédération Française Anorexie Boulimie) et AP-HP (DMU 11)</strong> : webinaire sur les
              troubles des conduites alimentaires (TCA) et les dérives des réseaux sociaux.
            </li>
            <li>
              <strong>FFAB</strong> : conférence sur les troubles des conduites alimentaires (TCA) et les thérapies
              cognitivo-comportementales (TCC).
            </li>
          </ul>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Domaines d'expertise en diététique</h2>

          <h3 className="mt-8 text-xl font-bold">Perte de poids, surpoids et obésité, y compris sous TMO</h3>
          <p className="mt-4 leading-8">
            Accompagnement de la perte de poids chez l'adulte, l'enfant, l'adolescent et la personne âgée, sans régime
            restrictif. Prise en charge du surpoids et de l'obésité, préparation et suivi de la chirurgie bariatrique,
            accompagnement sous traitement médicamenteux de l'obésité (TMO) en équipe pluridisciplinaire. Expérience de
            la chirurgie bariatrique acquise à l'hôpital Robert Schuman (ateliers collectifs et consultations
            post-opératoires).
          </p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/perte-de-poids/">perte de poids à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Troubles digestifs, MICI et syndrome de l'intestin irritable</h3>
          <p className="mt-4 leading-8">
            Syndrome de l'intestin irritable, colopathie fonctionnelle, reflux, MICI (maladie de Crohn, rectocolite
            hémorragique), maladie cœliaque. À l'hôpital Robert Schuman, il a élaboré des recommandations et protocoles
            nutritionnels en gastro-entérologie, notamment pour la maladie de Crohn, la RCH et les pancréatites, et des
            recommandations en chirurgie digestive. Il a suivi une formation MICI auprès de l'Association François
            Aupetit.
          </p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/troubles-digestifs/">troubles digestifs à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Troubles du comportement alimentaire (TCA)</h3>
          <p className="mt-4 leading-8">
            Boulimie, anorexie, hyperphagie, orthorexie, alimentation émotionnelle. Approche sans jugement, fondée sur
            la diététique comportementale et l'entretien motivationnel, complétée par des séminaires sur la gestion des
            TCA, les TCC et l'ACT.
          </p>
          <p className="mt-3 leading-8">
            En savoir plus :{" "}
            <Int href="/approche-dietetique-et-tca/">troubles du comportement alimentaire à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Oncologie et parcours cancer</h3>
          <p className="mt-4 leading-8">
            Suivi nutritionnel des patients atteints de cancer, dépistage et prise en charge de la dénutrition, ateliers
            de cuisine thérapeutique et pédagogique. Expérience en oncologie chez un prestataire de nutrition à
            domicile (HOMEPERF), au Centre Hospitalier de Lunéville et à l'hôpital Robert Schuman. Consultations pour
            la Ligue contre le cancer, comité de Moselle, depuis 2021.
          </p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/maladies-chroniques-et-aigues/">maladies chroniques et aiguës à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Diététique clinique et maladies chroniques</h3>
          <p className="mt-4 leading-8">
            Diabète, allergies et intolérances, dénutrition, chirurgies digestives, troubles hormonaux. Formation en
            nutrition clinique et métabolisme (DIU, Université Paris-Descartes) et en éducation thérapeutique du
            patient. Accompagnement nutritionnel des enfants et adolescents, notamment ceux présentant un TDAH ou un
            TSA.
          </p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/maladies-chroniques-et-aigues/">maladies chroniques et aiguës à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Équilibre alimentaire</h3>
          <p className="mt-4 leading-8">
            Éducation et prévention en nutrition santé, pour comprendre ce que l'on mange et construire un équilibre
            alimentaire adapté au quotidien.
          </p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/equilibre-alimentaire/">équilibre alimentaire à Metz</Int>.
          </p>

          <h3 className="mt-8 text-xl font-bold">Santé au travail</h3>
          <p className="mt-4 leading-8">Interventions en santé au travail, Grand Est, depuis 2021.</p>
          <p className="mt-3 leading-8">
            En savoir plus : <Int href="/sante-au-travail/">santé au travail à Metz</Int>.
          </p>

          <h2 className="font-calibri mt-14 text-3xl font-bold">
            Approche : une diététique comportementale, sans régime restrictif
          </h2>
          <p className="mt-4 leading-8">
            L'approche de Valentin Diamantini repose sur la diététique comportementale et l'entretien motivationnel. Il
            ne propose pas de régime restrictif : les ajustements sont progressifs et réalistes, construits à partir
            des habitudes, des sensations et des contraintes du quotidien. Écoute, bienveillance et pédagogie guident
            chaque consultation, pour réconcilier équilibre alimentaire, mode de vie et plaisir de manger.
          </p>

          <h2 className="font-calibri mt-14 text-3xl font-bold">
            Nutrition du sport : StrongDiet, CREPS de Lorraine, INSEP et pôles
          </h2>
          <p className="mt-4 leading-8">
            Valentin Diamantini accompagne les sportifs sous la marque <Ext href={STRONGDIET}>StrongDiet</Ext> :
            performance, récupération, compétition, hydratation, gestion du poids et compléments alimentaires. Le
            programme « Préparation nutritionnelle A2P » s'adresse aux sportifs de haut niveau comme aux compétiteurs
            amateurs.
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
            <li>
              <strong>
                <Ext href="https://www.creps-nancy.fr/creps.equipe">CREPS de Nancy</Ext> / CREPS de Lorraine
              </strong>{" "}
              (depuis 2023) : l'un des diététiciens-nutritionnistes référents. Suivi diététique de jeunes sportifs,
              notamment dans les pôles rugby, aviron et tir à l'arc et en sports collectifs. Élaboration de dispositifs
              d'optimisation des performances physiques et sportives chez les jeunes : hydratation, alimentation et
              choix alimentaires à visée d'éducation nutritionnelle.
            </li>
            <li>
              <strong>Pôle France Aviron</strong> : diététicien, toujours en poste. Suivi des athlètes de haut niveau,
              élaboration des recommandations nutritionnelles pour la pratique de l'aviron pour l'équipe de France,
              optimisation nutritionnelle pour la prévention des blessures et la performance, conseil sur l'usage des
              compléments alimentaires.
            </li>
            <li>
              <strong>Pôle France Boxe</strong> : diététicien. Mise en place de protocoles de nutrition pour les jeunes
              athlètes (récupération et gestion du poids).
            </li>
            <li>
              <strong>Pôle France Tir à l'arc</strong> : diététicien. Élaboration des recommandations nutritionnelles
              pour la pratique du tir à l'arc pour l'équipe de France, optimisation des performances cognitives,
              gestion du sommeil chez l'athlète de haut niveau et hydratation.
            </li>
            <li>
              <strong>Pôle Espoir Judo</strong> : interventions et accompagnement.
            </li>
            <li>
              <strong>Olympique de Boxe Annecy</strong> : nutritionniste du sport référent, prise en charge des
              sportifs et athlètes de haut niveau du club.
            </li>
            <li>
              <strong>Grand INSEP</strong> : participation à des projets d'optimisation de la performance en France,
              notamment l'élaboration d'un livret posant les recommandations et la création d'un guide à destination
              des sportifs de haut niveau.
            </li>
            <li>
              <strong>Suivi d'athlètes olympiques.</strong>
            </li>
          </ul>
          <p className="mt-4 leading-8">
            En savoir plus : <Int href="/nutrition-du-sport/">nutrition du sport à Metz</Int> et{" "}
            <Ext href={STRONGDIET}>StrongDiet</Ext>.
          </p>
          <p className="mt-4 leading-8">
            Voir aussi le parcours dédié à la nutrition du sport sur{" "}
            <Ext href="https://www.strongdiet-nutrition.com/a-propos/">StrongDiet (À propos)</Ext>.
          </p>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Enseignement, interventions et références</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
            <li>
              <strong>Depuis 2023</strong> : enseignant vacataire au BUT diététique, IUT Nancy-Brabois (Université de
              Lorraine), notamment en nutrition clinique et oncologique. Dossier de vacataire 2026-2027 validé en
              septembre 2026.
            </li>
            <li>
              <strong>13 novembre 2024</strong> : podcast{" "}
              <Ext href="https://podcast.ausha.co/a-table-contre-le-cancer/ep-1-parlons-denutrition-avec-valentin-diamantini">
                « Ep 1. Parlons dénutrition avec Valentin Diamantini »
              </Ext>
              , dans « À table contre le cancer ! » de l'association OncAdvice. Cet épisode aborde aussi la prise en
              charge nutritionnelle dans les cancers du sein et la gestion du comportement alimentaire.
            </li>
            <li>
              <strong>24 juin 2023</strong> : colloque{" "}
              <Ext href="https://www.afa.asso.fr/locations/mici-tour-maladie-de-crohn-rch-metz/">MICI Tour Metz</Ext> de
              l'Association François Aupetit (afa Crohn RCH France), à l'amphithéâtre de l'Hôpital Robert Schuman,
              intervention « Alimentation et MICI, une route vers le bien-être ».
            </li>
            <li>
              <strong>22 octobre 2021</strong> : conférence sur l'alimentation lors de la quinzaine santé/sécurité à
              Saint-Avold, citée dans{" "}
              <Ext href="https://www.republicain-lorrain.fr/economie/2021/10/22/saint-avold-l-entreprise-ursa-conclut-sa-premiere-quinzaine-sante-securite">
                Le Républicain Lorrain
              </Ext>
              .
            </li>
            <li>
              <strong>25 juin 2026</strong> :{" "}
              <Ext href="https://www.linkedin.com/posts/thyssenkruppprestafrance-qvct-bienaeatreautravail-share-7475188573839937537-qPZJ/">
                post LinkedIn de thyssenkrupp Presta France
              </Ext>{" "}
              sur une réunion d'échanges animée le 4 juin autour du lien entre nutrition, activité physique et
              bien-être, dans le cadre de sa démarche de qualité de vie au travail.
            </li>
            <li>
              <strong>7 novembre 2026</strong> : colloque anti-dopage à la médiathèque d'Amnéville, conseils et
              stratégie nutritionnelle de récupération.
            </li>
            <li>
              Engagement bénévole au sein de l'association OncAdvice (podcasts sur la dénutrition et conseils
              pratiques).
            </li>
            <li>
              Animation d'ateliers cuisine pour l'association c'cité (Fédération des Aveugles Grand Est), auprès de
              personnes aveugles et malvoyantes (
              <Ext href="https://fr.linkedin.com/posts/ccite_ecl-metz-handicap-activity-7158700511083298816-XSBo">
                post LinkedIn de c'cité
              </Ext>
              , atelier du 12 janvier 2024 à l'Espace Culture et Loisirs de Metz).
            </li>
          </ul>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Questions fréquentes</h2>
          <div className="mt-6 flex flex-col gap-4">
            {faqs.map((item) => (
              <details key={item.q} className="rounded-sm border border-[#e6e6e6] bg-[#f3f3f3]">
                <summary className="focus-ring cursor-pointer list-none px-4 py-4 text-[15px] font-semibold marker:content-none sm:px-5 sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Les accompagnements proposés au cabinet</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-8">
            <li>
              <Int href="/perte-de-poids/">Perte de poids à Metz</Int>
            </li>
            <li>
              <Int href="/troubles-digestifs/">Troubles digestifs et SII à Metz</Int>
            </li>
            <li>
              <Int href="/equilibre-alimentaire/">Équilibre alimentaire à Metz</Int>
            </li>
            <li>
              <Int href="/nutrition-du-sport/">Nutrition du sport à Metz</Int>
            </li>
            <li>
              <Int href="/maladies-chroniques-et-aigues/">Maladies chroniques et aiguës à Metz</Int>
            </li>
            <li>
              <Int href="/approche-dietetique-et-tca/">Troubles du comportement alimentaire à Metz</Int>
            </li>
            <li>
              <Int href="/sante-au-travail/">Santé au travail à Metz</Int>
            </li>
            <li>
              Nutrition du sport de haut niveau : <Ext href={STRONGDIET}>StrongDiet</Ext>
            </li>
          </ul>

          <h2 className="font-calibri mt-14 text-3xl font-bold">Prendre rendez-vous</h2>
          <p className="mt-4 leading-8">Cabinet : 5 rue Xavier Roussel, 57050 Metz. Téléphone : 07 82 59 31 10.</p>
          <p className="mt-6">
            <Ext href={DOCTOLIB}>Prendre rendez-vous sur Doctolib</Ext>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
