import { useState } from "react";
import "./App.css";
import "./site.css";

const contactEmail = "houedonou.fils@gmail.com";

const routes = {
  "/": "home",
  "/a-propos": "about",
  "/expertises": "expertises",
  "/conformite-apdp": "apdp",
  "/conformite-ars": "ars",
  "/archives-ged": "archives",
  "/formations": "training",
  "/sante": "health",
  "/faq": "faq",
  "/contact": "contact",
  "/mentions-legales": "legal",
  "/politique-confidentialite": "privacy",
  "/cgu": "terms",
  "/cgv": "sales",
  "/gestion-cookies": "cookies",
};

const legalPages = {
  legal: {
    title: "Mentions légales",
    intro:
      "Les informations ci-dessous identifient l’éditeur et l’hébergeur du site. Les éléments signalés « À compléter » nécessitent les renseignements officiels de la structure.",
    sections: [
      {
        title: "Éditeur du site",
        paragraphs: [
          "HOUEDONOU & FILS — structure éditrice du site.",
          "Adresse du siège : Lot 47 Akonaboè, Porto-Novo, entre la place de l’Unité et le commissariat du 5e arrondissement.",
          "Responsable de la publication : GBENOU HABIB TODEGNON ISAAC MAWUNAN.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          `E-mail : ${contactEmail}`,
          "Téléphone : 0161614747",
        ],
      },
      {
        title: "Hébergement",
        paragraphs: [
          "Hébergeur : Hostinger.",
          "Dénomination juridique et adresse de l’hébergeur : À compléter à partir des informations du contrat d’hébergement.",
        ],
      },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    intro:
      "Cette page décrit les informations saisies dans le formulaire de contact et leur transmission telle qu’elle est mise en œuvre sur le site.",
    sections: [
      {
        title: "Informations concernées",
        paragraphs: [
          "Le formulaire peut contenir le nom, le prénom, l’adresse e-mail, le domaine de la demande et le message. Le téléphone et l’organisation sont facultatifs.",
        ],
      },
      {
        title: "Utilisation et transmission",
        paragraphs: [
          `Lorsque vous envoyez le formulaire, les informations saisies sont transmises au serveur du site afin d’adresser votre demande par e-mail à ${contactEmail}. Le site ne les enregistre pas dans une base de données.`,
          "La durée de conservation des messages reçus dans la messagerie de HOUEDONOU & FILS est à préciser par la structure.",
        ],
      },
      {
        title: "Base juridique, conservation et droits",
        paragraphs: [
          "Base juridique du traitement des demandes reçues, durée de conservation, modalités d’exercice des droits et autorité compétente : À compléter par HOUEDONOU & FILS selon les règles applicables.",
          `Pour toute question relative à cette politique, vous pouvez écrire à ${contactEmail}.`,
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Le code actuel du site ne configure aucun outil de mesure d’audience ou de publicité. Consultez la page « Gestion des cookies » pour les informations disponibles et les moyens de contrôle dans votre navigateur.",
        ],
      },
    ],
  },
  terms: {
    title: "Conditions générales d’utilisation",
    intro:
      "Les présentes informations concernent l’accès au site HOUEDONOU & FILS, qui présente les activités de la structure et permet de préparer une demande de contact.",
    sections: [
      {
        title: "Utilisation du site",
        paragraphs: [
          "L’utilisateur s’engage à utiliser le site conformément aux lois et règlements applicables et à ne pas perturber son fonctionnement.",
          "Le site ne propose pas de création de compte ni de dépôt public de contenu.",
        ],
      },
      {
        title: "Contenus et disponibilité",
        paragraphs: [
          "Titularité des contenus, conditions de réutilisation, modalités de disponibilité du site et limites de responsabilité : À compléter par HOUEDONOU & FILS.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Droit applicable et modalités de règlement des différends : À compléter par HOUEDONOU & FILS.",
        ],
      },
    ],
  },
  sales: {
    title: "Conditions générales de vente",
    intro:
      "Les informations commerciales ci-dessous restent à préciser par HOUEDONOU & FILS. Le site ne comporte pas de commande ni de paiement en ligne.",
    sections: [
      {
        title: "Offres et tarifs",
        paragraphs: [
          "Le site présente des prestations et des formations. Les modalités de commande, la confirmation des disponibilités, les tarifs applicables et leur traitement fiscal sont à compléter et à confirmer avant tout engagement.",
        ],
      },
      {
        title: "Commande et paiement",
        paragraphs: [
          "Procédure de commande, moyens et échéances de paiement, conditions d’acceptation d’une commande : À compléter.",
        ],
      },
      {
        title: "Réalisation, annulation et réclamation",
        paragraphs: [
          "Modalités de réalisation des prestations et formations, règles d’annulation ou de report, remboursements et traitement des réclamations : À compléter.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Droit applicable et modalités de règlement des différends commerciaux : À compléter par HOUEDONOU & FILS.",
        ],
      },
    ],
  },
  cookies: {
    title: "Gestion des cookies",
    intro:
      "Informations sur les cookies et les moyens de les gérer lors de votre navigation sur le site HOUEDONOU & FILS.",
    sections: [
      {
        title: "Comprendre les cookies",
        paragraphs: [
          "Un cookie est un petit fichier texte enregistré sur votre terminal lors de la consultation d’un site. Il peut être conservé pendant votre visite (cookie de session) ou lors de visites ultérieures (cookie persistant). Un cookie propriétaire est déposé par le site consulté ; un cookie tiers provient d’un autre domaine.",
        ],
      },
      {
        title: "Gérer les cookies dans votre navigateur",
        paragraphs: [
          "Vous pouvez consulter, bloquer ou supprimer les cookies depuis les paramètres de votre navigateur. Les modalités varient selon le navigateur ; consultez son aide pour connaître les étapes à suivre.",
        ],
      },
    ],
  },
};

const expertiseAreas = [
  {
    id: "apdp",
    number: "01",
    category: "Conformité APDP",
    title: "Accompagnement à la conformité APDP",
    description:
      "Un appui pour identifier et préparer les démarches relatives aux traitements de données personnelles auprès de l’APDP.",
    points: [
      "Analyse de la situation et des formalités applicables",
      "Accompagnement des démarches de déclaration",
      "Préparation des demandes d’autorisation",
      "Conseils adaptés à votre activité",
    ],
  },
  {
    id: "ars",
    number: "02",
    category: "Conformité ARS",
    title: "Accompagnement et assistance dans la conformité ARS",
    description:
      "Un accompagnement adapté aux besoins des établissements de santé pour organiser leurs démarches et leurs dispositifs.",
    points: [
      "Évaluation des besoins de l’établissement",
      "Appui à l’organisation des démarches",
      "Accompagnement à la mise en place de procédures adaptées",
      "Assistance aux équipes selon les exigences applicables",
    ],
  },
  {
    id: "archivage",
    number: "03",
    category: "Formation",
    title: "Formation à l’archivage physique et électronique",
    description:
      "Des formations et un accompagnement pour organiser le traitement et la conservation des archives et de l’information documentaire.",
    points: [
      "Organisation des archives et des centres documentaires",
      "Archivage physique et électronique",
      "Dématérialisation des courriers, factures et actes",
      "Formation des équipes",
    ],
  },
  {
    id: "ged",
    number: "04",
    category: "Gestion documentaire",
    title: "Gestion électronique des documents",
    description:
      "Conseil et accompagnement pour structurer les documents, les bibliothèques et les systèmes d’information documentaire.",
    points: [
      "Audit documentaire et étude des besoins",
      "Intégration d’une solution de GED libre ou propriétaire",
      "Bibliothèques virtuelles et bases documentaires",
      "Informatisation des centres d’archives",
    ],
  },
  {
    id: "lcb-ft",
    number: "05",
    category: "Conformité",
    title: "Lutte contre le blanchiment des capitaux",
    description:
      "Formations sur la prévention du blanchiment de capitaux et du financement du terrorisme, adaptées aux secteurs concernés.",
    points: [
      "Banques, microfinances et assurances",
      "Secteur immobilier",
      "Professions juridiques",
      "Vigilance, contrôles et obligations sectorielles",
    ],
  },
];

const courses = [
  {
    id: "formation-droit-numerique",
    menuTitle: "Droit numérique",
    title: "Droit du Numérique",
    description:
      "Approche complète du cadre juridique applicable aux activités numériques, incluant la protection des données personnelles, le droit de l’intelligence artificielle, le commerce électronique et la cybersécurité.",
    program:
      "Loi n° 2017-20 du 20 avril 2018 portant Code du numérique en République du Bénin, cybersécurité, commerce électronique, environnement juridique du numérique au travail et blanchiment.",
    audience: "Juristes, DSI, RSSI, RH, conformité…",
    duration: "25h",
    price: "150.000 FCFA",
  },
  {
    id: "formation-droit-cybersecurite",
    menuTitle: "Droit cyber",
    title: "Droit de la Cybersécurité",
    description:
      "Approche juridique de la cybersécurité : obligations, référentiels et gestion des risques cyber.",
    program:
      "Intrusions, conformité, documentation sécurité, bug bounty, audit cyber et pseudonymisation.",
    audience: "Juristes, RSSI, auditeurs…",
    duration: "35h",
    price: "200.000 FCFA",
  },
  {
    id: "formation-cybersecurite-donnees",
    menuTitle: "Cyber & données",
    title: "Cybersécurité et Protection des Données Personnelles",
    description:
      "Formation transverse à la sécurité et protection des données personnelles.",
    program:
      "Loi n°2017-20 du 20 avril 2018 portant Code du numérique en République du Bénin, gouvernance cyber, obligations métiers, analyse de risques, plan d’actions.",
    audience: "Juristes, DSI, RH, conformité…",
    duration: "25h",
    price: "150.000 FCFA",
  },
  {
    id: "formation-lcb-ft-finance",
    menuTitle: "LCB-FT — Finance",
    title: "Lutte contre le Blanchiment - Banques, Microfinances, Assurances",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
  {
    id: "formation-lcb-ft-immobilier",
    menuTitle: "LCB-FT — Immobilier",
    title: "Lutte contre le Blanchiment - Secteur Immobilier",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
  {
    id: "formation-lcb-ft-juridique",
    menuTitle: "LCB-FT — Juridique",
    title: "Lutte contre le Blanchiment - Professions Juridiques (Avocats, Notaires)",
    description: "À programmer",
    program: "À programmer",
    audience: "À programmer",
    duration: "À programmer",
    price: "À programmer",
  },
];

const faqs = [
  {
    question: "À qui s’adressent vos services ?",
    answer:
      "Les entreprises, associations, institutions publiques, professions réglementées, structures de santé et autres organismes peuvent nous solliciter. L’accompagnement est défini selon votre activité, vos traitements et vos besoins.",
  },
  {
    question: "Pouvez-vous accompagner un projet de vidéosurveillance ?",
    answer:
      "Nous pouvons vous aider à examiner les traitements envisagés et à identifier les démarches à vérifier auprès de l’APDP. Les formalités dépendent de la situation et doivent être confirmées avec l’autorité compétente.",
  },
];

function Icon({ name }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4M11 8v6M8 11h6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      {paths[name] ?? paths.arrow}
    </svg>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-artwork">
      <img
        src="/images/accueil-conformite-numerique.png"
        alt="Équipe travaillant sur la digitalisation, la protection des données et la conformité"
        className="hero-image"
      />
    </div>
  );
}

function RoutePage({ page, currentPage, children }) {
  return currentPage === page ? children : null;
}

function LegalInformationPage({ page }) {
  const content = legalPages[page];

  return (
    <section
      aria-labelledby="legal-page-title"
      className={`legal-page${page === "cookies" ? " legal-page--cookies" : ""}`}
    >
      <div className="section-shell legal-page-shell">
        <p className="section-kicker">HOUEDONOU &amp; FILS</p>
        <h1 id="legal-page-title">{content.title}</h1>
        <p className="legal-page-intro">{content.intro}</p>
        {page === "cookies" && (
          <aside
            aria-labelledby="cookie-status-title"
            className="cookie-status"
          >
            <div className="cookie-status-summary">
              <p className="cookie-status-label">Situation actuelle</p>
              <h2 id="cookie-status-title">
                Aucun outil de mesure d’audience ou de publicité n’est configuré.
              </h2>
              <p>
                Le site ne propose pas de panneau de consentement pour des cookies
                optionnels.
              </p>
            </div>
            <dl className="cookie-status-list">
              <div>
                <dt>Mesure d’audience</dt>
                <dd>Non configurée</dd>
              </div>
              <div>
                <dt>Publicité</dt>
                <dd>Non configurée</dd>
              </div>
              <div>
                <dt>Gestionnaire de consentement</dt>
                <dd>Non proposé</dd>
              </div>
            </dl>
          </aside>
        )}
        <div
          className={`legal-sections${page === "cookies" ? " legal-sections--cookies" : ""}`}
        >
          {content.sections.map((section, index) => (
            <section
              aria-labelledby={`legal-section-${page}-${index}`}
              className="legal-section"
              key={section.title}
            >
              <h2 id={`legal-section-${page}-${index}`}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        {page === "privacy" && (
          <a className="legal-inline-link" href="/gestion-cookies">
            Consulter la page de gestion des cookies
          </a>
        )}
        {page === "cookies" && (
          <a className="legal-inline-link" href="/politique-confidentialite">
            Consulter la politique de confidentialité
          </a>
        )}
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactSubmission, setContactSubmission] = useState({
    status: "idle",
    message: "",
  });
  const page = routes[window.location.pathname] ?? "not-found";
  const visibleExpertiseAreas = page === "archives"
    ? expertiseAreas.filter((area) => area.id === "archivage" || area.id === "ged")
    : expertiseAreas;

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      lastName: String(formData.get("lastName") ?? ""),
      firstName: String(formData.get("firstName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const apiBaseUrl =
      import.meta.env.VITE_CONTACT_API_URL ||
      (import.meta.env.DEV ? "http://localhost:5000" : "");

    if (!apiBaseUrl) {
      setContactSubmission({
        status: "error",
        message:
          "L’envoi en ligne n’est pas encore configuré. Vous pouvez nous écrire directement à l’adresse indiquée ci-dessous.",
      });
      return;
    }

    setContactSubmission({ status: "sending", message: "Envoi en cours…" });

    try {
      const response = await fetch(
        `${apiBaseUrl.replace(/\/+$/, "")}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setContactSubmission({
          status: "error",
          message:
            typeof result?.message === "string"
              ? result.message
              : "L’envoi n’a pas abouti. Veuillez réessayer.",
        });
        return;
      }

      form.reset();
      setContactSubmission({
        status: "success",
        message: "Votre message a bien été envoyé à HOUEDONOU & FILS.",
      });
    } catch {
      setContactSubmission({
        status: "error",
        message:
          "Le service d’envoi est momentanément inaccessible. Réessayez ou écrivez-nous directement à l’adresse indiquée ci-dessous.",
      });
    }
  }

  return (
    <div className="site">
      <header className="site-header">
        <a
          aria-label="HOUEDONOU & FILS — accueil"
          className="brand"
          href="/"
          onClick={closeMenu}
        >
          <span aria-hidden="true" className="brand-logo-crop">
            <img src="/houedonou-fils-logo.jpg" alt="" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">HOUEDONOU <span>&amp; FILS</span></span>
          </span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <nav
          aria-label="Navigation principale"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          <a href="/" onClick={closeMenu}>Accueil</a>
          <a href="/a-propos" onClick={closeMenu}>À propos</a>
          <a href="/expertises" onClick={closeMenu}>Expertises</a>
          <a href="/conformite-apdp" onClick={closeMenu}>Conformité APDP</a>
          <a href="/conformite-ars" onClick={closeMenu}>Conformité ARS</a>
          <a href="/formations" onClick={closeMenu}>Formations</a>
          <a href="/sante" onClick={closeMenu}>Santé</a>
          <a href="/faq" onClick={closeMenu}>FAQ</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <RoutePage page="home" currentPage={page}>
        <section aria-labelledby="hero-title" className="hero" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Numérique · Données · Archives
            </p>
            <h1 id="hero-title">
              Le numérique,
              <br />
              en <em>confiance.</em>
            </h1>
            <p className="hero-description">
              Conseil, accompagnement et formation pour aider les organisations
              à protéger leurs données, maîtriser leurs risques et faire évoluer
              leurs pratiques.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="/expertises">
                Découvrir nos expertises
                <Icon name="arrow" />
              </a>
            </div>
            <div className="hero-assurance">
              <span aria-hidden="true" className="assurance-line" />
              <span>Accompagnement sur mesure</span>
            </div>
          </div>
          <HeroArtwork />
          <span aria-hidden="true" className="hero-index">CONSEIL — FORMATION</span>
        </section>
        </RoutePage>

        <RoutePage page="about" currentPage={page}>
        <section aria-labelledby="about-title" className="intro-section" id="a-propos">
          <div className="section-shell intro-grid">
            <div>
              <p className="section-kicker">Qui sommes-nous ?</p>
              <h2 id="about-title">
                HOUEDONOU &amp; FILS — Votre partenaire conformité.
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                HOUEDONOU &amp; FILS accompagne les organisations dans leurs
                démarches de conformité et l’amélioration de leurs pratiques de gestion
                documentaire.
              </p>
              <div className="about-facts">
                <div className="about-fact">
                  <h3>Nos domaines d’intervention</h3>
                  <p>
                    Ils couvrent la conformité auprès de l’APDP, l’accompagnement
                    des établissements de santé dans leurs démarches de conformité
                    ARS, la formation à l’archivage physique et électronique, la
                    gestion électronique des documents et la lutte contre le
                    blanchiment des capitaux.
                  </p>
                </div>
                <div className="about-fact">
                  <h3>Un accompagnement adapté</h3>
                  <p>
                    À travers ces domaines, HOUEDONOU &amp; FILS vise à
                    apporter aux organisations un accompagnement adapté à
                    leurs besoins en matière de conformité, de gestion de
                    l’information et de maîtrise de leurs obligations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="apdp" currentPage={page}>
        <section aria-labelledby="apdp-title" className="expertise-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Conformité APDP</p>
                <h2 id="apdp-title">Protéger les données personnelles de votre organisation.</h2>
              </div>
              <p>
                Un accompagnement pour comprendre les démarches applicables à
                vos traitements et préparer vos échanges avec l’APDP.
              </p>
            </div>
            <div className="course-grid">
              <article className="course-card">
                <h3>Accompagnement et assistance</h3>
                <p className="course-description">
                  Nous vous aidons à examiner votre situation et à préparer les
                  formalités nécessaires, selon les exigences applicables.
                </p>
                <div className="course-details">
                  <div>
                    <h4>Nos interventions</h4>
                    <p>
                      Analyse des traitements, identification des démarches à
                      vérifier, préparation des déclarations et demandes
                      d’autorisation, et assistance adaptée à votre activité.
                    </p>
                  </div>
                  <div>
                    <h4>Une démarche adaptée</h4>
                    <p>
                      Chaque accompagnement est défini selon la situation de
                      l’organisation et les indications de l’autorité compétente.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="ars" currentPage={page}>
        <section aria-labelledby="ars-title" className="expertise-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Conformité ARS</p>
                <h2 id="ars-title">Accompagnement et assistance des établissements de santé.</h2>
              </div>
              <p>
                Un appui adapté à l’activité de chaque établissement et aux
                exigences applicables à sa situation.
              </p>
            </div>
            <div className="course-grid">
              <article className="course-card">
                <h3>Accompagnement</h3>
                <p className="course-description">
                  Nous aidons l’établissement à faire le point sur ses besoins
                  et à organiser ses démarches de conformité auprès de l’ARS.
                </p>
                <div className="course-details">
                  <div>
                    <h4>Selon vos besoins</h4>
                    <p>
                      État des lieux, identification des actions à conduire et
                      accompagnement dans la mise en place de procédures adaptées.
                    </p>
                  </div>
                </div>
              </article>
              <article className="course-card">
                <h3>Assistance</h3>
                <p className="course-description">
                  Un soutien pratique aux équipes pour structurer et suivre
                  les dispositifs retenus par l’établissement.
                </p>
                <div className="course-details">
                  <div>
                    <h4>Appui aux équipes</h4>
                    <p>
                      Aide à l’organisation, à la préparation des documents et
                      au suivi des actions, en lien avec les exigences applicables.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        </RoutePage>

        {(page === "expertises" || page === "archives") && (
        <section aria-labelledby="expertise-title" className="expertise-section" id="expertises">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">
                  {page === "archives" ? "Archives & gestion documentaire" : "Nos activités"}
                </p>
                <h2 id="expertise-title">
                  {page === "archives"
                    ? <>Organiser et valoriser votre <em>information.</em></>
                    : <>Nos domaines d’intervention, au service de votre <em>organisation.</em></>}
                </h2>
              </div>
              <p>
                {page === "archives"
                  ? "Découvrez nos services en archivage physique et électronique ainsi qu’en gestion électronique des documents."
                  : "Nos domaines d’intervention, présentés dans leur périmètre, avec des modalités adaptées à vos besoins."}
              </p>
            </div>

            <div className="expertise-grid">
              {visibleExpertiseAreas.map((area) => (
                <article className="expertise-card" id={area.id} key={area.number}>
                  <div className="expertise-card-top">
                    <span className="expertise-number">{area.number}</span>
                    <span className="expertise-category">{area.category}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p className="expertise-description">{area.description}</p>
                  <ul>
                    {area.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        )}

        <RoutePage page="training" currentPage={page}>
        <section
          aria-labelledby="training-title"
          className="training-section"
          id="formations"
        >
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Notre offre de formation</p>
                <h2 id="training-title">Notre offre de formation</h2>
              </div>
              <p>
                Dans le cadre de nos activités, nous proposons deux modalités de formation.
              </p>
            </div>
            <div className="course-grid">
              {courses.map((course) => (
                <article className="course-card" id={course.id} key={course.id}>
                  <h3>{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  <div className="course-facts">
                    <p>
                      <span>Durée</span>
                      <strong>{course.duration}</strong>
                    </p>
                    <p>
                      <span>Tarif</span>
                      <strong>{course.price}</strong>
                    </p>
                  </div>
                  <div className="course-details">
                    <div>
                      <h4>Programme / Contenu</h4>
                      <p>{course.program}</p>
                    </div>
                    <div>
                      <h4>Public visé</h4>
                      <p>{course.audience}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="training-formats">
              <strong>Formations INTRA :</strong> organisées sur mesure en entreprise.
            </p>
            <p className="training-formats">
              <strong>Formations INTER :</strong> organisées en sessions collectives ouvertes à tous.
            </p>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="about" currentPage={page}>
        <section aria-labelledby="method-title" className="method-section" id="approche">
          <div className="section-shell method-layout">
            <div>
              <p className="section-kicker">Notre approche</p>
              <h2 id="method-title">
                Pragmatique, réactive et <em>opérationnelle.</em>
              </h2>
              <p className="method-intro">
                Les équipes savent s’intégrer rapidement dans les environnements
                les plus complexes, dans une démarche collaborative.
              </p>
            </div>
            <ol className="method-steps">
              <li>
                <span>01</span>
                <div>
                  <h3>Pragmatiques</h3>
                  <p>Savoir-faire et connaissances pratiques de terrain.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Réactives et opérationnelles</h3>
                  <p>Capables de s’intégrer rapidement dans des environnements complexes.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Collaboratives</h3>
                  <p>Une démarche collaborative dans l’accompagnement.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="health" currentPage={page}>
        <section aria-labelledby="health-title" className="health-page" id="sante">
          <div className="health-page-hero">
            <div className="section-shell">
              <p className="section-kicker">Établissements de santé</p>
              <h2 id="health-title">
                Santé : promouvoir des établissements de soins mieux organisés et sécurisés
              </h2>
              <p>
                Les établissements de santé doivent disposer d'un environnement adapté,
                de dispositifs médicaux appropriés et d'une organisation permettant
                d'assurer la qualité des prestations et la sécurité des patients.
              </p>
              <p>
                HOUEDONOU &amp; FILS s'inscrit dans cette dynamique à travers son
                intérêt pour l'accompagnement des établissements de santé dans leurs
                démarches de conformité, d'organisation et d'évaluation.
              </p>
            </div>
          </div>

          <div className="section-shell health-page-content">
            <section aria-labelledby="health-devices-title" className="health-content-section">
              <div className="health-section-heading">
                <p className="section-kicker">01 — Équipements et environnement</p>
                <h3 id="health-devices-title">Les dispositifs adaptés dans les établissements de santé</h3>
                <p>
                  Un établissement de santé doit disposer de dispositifs et
                  d'équipements adaptés à ses activités et aux besoins des patients.
                </p>
              </div>
              <ul className="health-feature-list">
                <li><strong>Dispositifs de surveillance :</strong> équipements permettant le suivi des paramètres vitaux des patients.</li>
                <li><strong>Équipements de soins :</strong> matériels nécessaires aux actes de soins et aux interventions.</li>
                <li><strong>Dispositifs d'urgence :</strong> équipements destinés à la prise en charge des situations urgentes.</li>
                <li><strong>Hygiène et stérilisation :</strong> matériels et installations contribuant à la prévention des infections.</li>
                <li><strong>Équipements de protection :</strong> dispositifs permettant de protéger les patients et les professionnels de santé.</li>
              </ul>

              <div aria-label="Exemples en établissement de santé" className="health-image-grid">
                <figure>
                  <img alt="Professionnel de santé utilisant un équipement d'imagerie médicale" loading="lazy" src="/images/sante/dispositifs.png" />
                  <figcaption>Dispositifs et équipements médicaux</figcaption>
                </figure>
                <figure>
                  <img alt="Soignante surveillant les paramètres d'une patiente" loading="lazy" src="/images/sante/surveillance.png" />
                  <figcaption>Surveillance des patients</figcaption>
                </figure>
                <figure>
                  <img alt="Équipe examinant l'organisation d'un établissement de santé" loading="lazy" src="/images/sante/evaluation.png" />
                  <figcaption>Évaluation et organisation</figcaption>
                </figure>
                <figure>
                  <img alt="Professionnels de santé en tenue de protection auprès d'une patiente" loading="lazy" src="/images/sante/hygiene.png" />
                  <figcaption>Hygiène et prévention des infections</figcaption>
                </figure>
                <figure>
                  <img alt="Professionnelles consultant des documents dans un espace de pharmacie" loading="lazy" src="/images/sante/organisation.png" />
                  <figcaption>Organisation des services</figcaption>
                </figure>
              </div>
            </section>

            <div className="health-info-grid">
              <section aria-labelledby="health-quality-title" className="health-content-section">
                <p className="section-kicker">02 — Qualité</p>
                <h3 id="health-quality-title">Qualité et sécurité des soins</h3>
                <p>La qualité des soins repose également sur :</p>
                <ul>
                  <li>Le respect des procédures de soins.</li>
                  <li>La prévention des risques associés aux soins.</li>
                  <li>La disponibilité des équipements nécessaires.</li>
                  <li>La bonne organisation des services.</li>
                  <li>Le suivi et l'évaluation des pratiques professionnelles.</li>
                </ul>
              </section>

              <section aria-labelledby="health-evaluation-title" className="health-content-section">
                <p className="section-kicker">03 — Évaluation</p>
                <h3 id="health-evaluation-title">Évaluation des établissements de santé</h3>
                <p>
                  L'évaluation des établissements de santé permet d'examiner
                  différents aspects de leur fonctionnement, notamment :
                </p>
                <ul>
                  <li>Les conditions d'accueil et de prise en charge des patients.</li>
                  <li>La disponibilité et l'adaptation des équipements.</li>
                  <li>L'organisation des services.</li>
                  <li>Les mesures de prévention des risques.</li>
                  <li>Les pratiques relatives à la sécurité des patients.</li>
                </ul>
              </section>
            </div>

            <section aria-labelledby="health-commitment-title" className="health-commitment">
              <p className="section-kicker">04 — Notre engagement</p>
              <h3 id="health-commitment-title">Conformité, évaluation et sécurité des patients</h3>
              <p>
                HOUEDONOU &amp; FILS souhaite contribuer à une meilleure organisation
                des établissements de santé en mettant l'accent sur la conformité,
                l'évaluation et la sécurité des patients.
              </p>
              <p>
                Notre approche s'inscrit dans une logique d'accompagnement et
                d'amélioration continue, en tenant compte des exigences applicables
                au secteur sanitaire.
              </p>
            </section>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="faq" currentPage={page}>
        <section aria-labelledby="faq-title" className="faq-section" id="faq">
          <div className="section-shell faq-layout">
            <div>
              <p className="section-kicker">Questions fréquentes</p>
              <h2 id="faq-title">
                Les informations <em>essentielles.</em>
              </h2>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span>+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        </RoutePage>

        <RoutePage page="contact" currentPage={page}>
        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <p className="section-kicker">Contact</p>
              <h2 id="contact-title">Écrire à HOUEDONOU &amp; FILS.</h2>
              <p>
                Renseignez les champs ci-dessous pour envoyer directement votre
                demande à HOUEDONOU &amp; FILS.
              </p>
              <address aria-label="Coordonnées de HOUEDONOU & FILS" className="contact-details">
                <div>
                  <span>E-mail</span>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </div>
                <div>
                  <span>Téléphone</span>
                  <a href="tel:0161614747">0161614747</a>
                </div>
              </address>
            </div>
            <form
              aria-busy={contactSubmission.status === "sending"}
              className="contact-form"
              onSubmit={handleContactSubmit}
            >
              <div className="contact-form-grid">
                <label>
                  Nom *
                  <input autoComplete="family-name" name="lastName" required />
                </label>
                <label>
                  Prénom *
                  <input autoComplete="given-name" name="firstName" required />
                </label>
                <label>
                  Adresse e-mail *
                  <input autoComplete="email" name="email" required type="email" />
                </label>
                <label>
                  Téléphone (facultatif)
                  <input autoComplete="tel" name="phone" type="tel" />
                </label>
              </div>
              <label>
                Organisation (facultatif)
                <input autoComplete="organization" name="organization" />
              </label>
              <label>
                Domaine concerné *
                <select defaultValue="" name="topic" required>
                  <option disabled value="">Choisir un domaine</option>
                  <option>Conformité APDP</option>
                  <option>Conformité ARS</option>
                  <option>Dispositifs adaptés aux établissements de santé</option>
                  <option>Notre offre de formation</option>
                  <option>Formation à l’archivage physique et électronique</option>
                  <option>Gestion électronique des documents</option>
                  <option>Lutte contre le blanchiment des capitaux</option>
                  <option>Autre demande</option>
                </select>
              </label>
              <label>
                Votre message *
                <textarea minLength={10} name="message" required rows={5} />
              </label>
              <p className="contact-form-note">
                Votre demande sera transmise par e-mail à HOUEDONOU &amp; FILS.
                Évitez d’inclure des données sensibles ou des pièces
                confidentielles. En cas de difficulté, écrivez à{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
              {contactSubmission.status !== "idle" && (
                <p
                  aria-live={
                    contactSubmission.status === "error" ? "assertive" : "polite"
                  }
                  className={`contact-form-feedback contact-form-feedback--${contactSubmission.status}`}
                  role={
                    contactSubmission.status === "error" ? "alert" : "status"
                  }
                >
                  {contactSubmission.message}
                </p>
              )}
              <button
                className="button button-dark"
                disabled={contactSubmission.status === "sending"}
                type="submit"
              >
                {contactSubmission.status === "sending"
                  ? "Envoi en cours…"
                  : "Envoyer mon message"}{" "}
                <Icon name="arrow" />
              </button>
            </form>
          </div>
        </section>
        </RoutePage>

        {["legal", "privacy", "terms", "sales", "cookies"].includes(page) && (
          <LegalInformationPage page={page} />
        )}

        {page === "not-found" && (
          <section className="intro-section">
            <div className="section-shell">
              <h1>Page introuvable</h1>
              <p>Cette page n’existe pas ou a été déplacée.</p>
              <a className="button button-dark" href="/">Retour à l’accueil</a>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <a aria-label="HOUEDONOU & FILS — accueil" className="footer-brand" href="/">
          <span aria-hidden="true" className="footer-logo-crop">
            <img src="/houedonou-fils-logo.jpg" alt="" />
          </span>
          <span>HOUEDONOU <span>&amp; FILS</span></span>
        </a>
        <div className="footer-links">
          <a href="/a-propos">À propos</a>
          <a href="/expertises">Expertises</a>
          <a href="/conformite-apdp">Conformité APDP</a>
          <a href="/conformite-ars">Conformité ARS</a>
          <a href="/formations">Formations</a>
          <a href="/sante">Santé</a>
          <a href="/contact">Contact</a>
          <a href="/faq">FAQ</a>
        </div>
        <nav aria-label="Réseaux sociaux" className="footer-social-links">
          <a
            href="https://www.facebook.com/profile.php?id=61594779686704"
            rel="noopener noreferrer"
            target="_blank"
          >
            Suivre HOUEDONOU &amp; FILS sur Facebook
          </a>
          <a
            href="https://www.linkedin.com/search/results/companies/?keywords=Houedonou%20%26%20Fils"
            rel="noopener noreferrer"
            target="_blank"
          >
            Rechercher HOUEDONOU &amp; FILS sur LinkedIn
          </a>
        </nav>
        <nav aria-label="Informations légales" className="footer-legal-links">
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/politique-confidentialite">Politique de confidentialité</a>
          <a href="/cgu">Conditions générales d’utilisation (CGU)</a>
          <a href="/cgv">Conditions générales de vente (CGV)</a>
          <a href="/gestion-cookies">Gestion des cookies</a>
        </nav>
        <p className="footer-copyright">
          © {new Date().getFullYear()} HOUEDONOU &amp; FILS. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}

export default App;
