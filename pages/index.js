import Footer from '../components/Footer';
import Header from '../components/Header';
import Layout, { GradientBackground } from '../components/Layout';
import { getGlobalData } from '../utils/global-data';
import SEO from '../components/SEO';

const NAV_ITEMS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Procedure', href: '#procedure' },
  { label: 'A propos', href: '#apropos' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Contact & CV', href: '#contact' },
];

export default function Index({ globalData }) {
  return (
    <Layout>
      <SEO
        title={`${globalData.name} | Portfolio`}
        description="Portfolio professionnel avec procedure, a propos, experiences, contact et CV."
      />
      <Header name={globalData.name} />
      <nav className="sticky top-0 z-40 w-full px-6 py-4 backdrop-blur-sm transition-all duration-300">
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-slate-900/10 bg-white/90 px-4 py-3 text-sm text-slate-700 shadow-lg shadow-amber-900/5 dark:border-white/10 dark:bg-slate-950/90 dark:text-slate-200">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/60 hover:text-slate-900 dark:hover:bg-amber-200/10"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      <main className="w-full px-6 pb-24">
        <section
          id="accueil"
          className="relative mt-10 overflow-hidden rounded-3xl border border-slate-900/10 bg-[radial-gradient(1200px_circle_at_top,rgba(251,191,36,0.28),transparent_60%),radial-gradient(900px_circle_at_right,rgba(59,130,246,0.18),transparent_55%)] p-8 text-slate-900 shadow-xl shadow-amber-900/10 dark:border-white/10 dark:bg-[radial-gradient(1200px_circle_at_top,rgba(251,191,36,0.12),transparent_60%),radial-gradient(900px_circle_at_right,rgba(59,130,246,0.2),transparent_55%)] dark:text-white md:p-12"
        >
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700 dark:text-amber-200">
                Portfolio personnel
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                {globalData.name}
              </h1>
              <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">
                Etudiant en BTS SIO avec un objectif oriente vers l informatique systeme
                et reseau, puis une licence STS et un master en informatique. Ce
                portfolio presente un parcours, des realisations et les moyens de
                prise de contact.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Demarrer un projet
                </a>
                <a
                  href="#cv"
                  className="rounded-full border border-slate-900/20 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-900/60 hover:bg-white/80 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                >
                  Voir le CV
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/40 bg-white/70 p-6 text-slate-700 shadow-lg shadow-amber-900/10 backdrop-blur dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-200">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Ce que ce portfolio apporte
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  Une vision claire des priorites et des objectifs.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  Une procedure structuree pour livrer avec serenite.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-500" />
                  Des experiences qui montrent la polyvalence.
                </li>
              </ul>
              <div className="mt-6 rounded-2xl bg-amber-100/70 p-4 text-xs uppercase tracking-[0.3em] text-amber-700 dark:bg-amber-200/10 dark:text-amber-200">
                Disponible pour collaborations creatives
              </div>
            </div>
          </div>
        </section>

        <section id="procedure" className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Procedure
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
                Une methode simple, efficace et transparente
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
              Chaque projet suit un cadre precis pour garantir la coherence, la
              creativite et la performance. Les etapes sont flexibles selon le
              contexte, mais toujours guidees par les objectifs.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: '01. Clarifier',
                text: 'Audit rapide, discussion des besoins et priorisation des enjeux.',
              },
              {
                title: '02. Concevoir',
                text: 'Mise en place de l architecture visuelle et des contenus.',
              },
              {
                title: '03. Livrer',
                text: 'Production, tests et optimisation pour une livraison fiable.',
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-900/10 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950"
              >
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-slate-900/10 bg-slate-50 p-8 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Procedures ecrites
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">
                  Consulter chaque procedure directement sur le site
                </h3>
              </div>
              <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
                Chaque fiche resume les etapes, les outils et les bonnes
                pratiques. Elles peuvent etre mises a jour a mesure que les
                methodes evoluent.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Procedure 01',
                  text: 'Preparation du cahier des charges et collecte des besoins.',
                  href: '/posts/example-post-1',
                },
                {
                  title: 'Procedure 02',
                  text: 'Structuration des contenus et planification des livrables.',
                  href: '/posts/example-post-2',
                },
                {
                  title: 'Procedure 03',
                  text: 'Validation finale, tests et documentation de livraison.',
                  href: '/posts/example-post-3',
                },
              ].map((procedure) => (
                <a
                  key={procedure.title}
                  href={procedure.href}
                  className="group rounded-2xl border border-slate-900/10 bg-white p-6 shadow-md shadow-slate-900/5 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg dark:border-white/10 dark:bg-slate-900"
                >
                  <h4 className="text-lg font-semibold text-slate-900 transition group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-200">
                    {procedure.title}
                  </h4>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {procedure.text}
                  </p>
                  <span className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.3em] text-amber-700 dark:text-amber-200">
                    Lire la procedure
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="apropos" className="mt-16">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-900/10 bg-white p-8 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                A propos
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
                Construire des experiences claires et memorables
              </h2>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                L approche combine narration, design fonctionnel et vision
                strategique. L objectif est de transformer des idees en parcours
                fluides qui inspirent confiance et engagement.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  'Design d interface et direction artistique',
                  'Branding et identite visuelle',
                  'Strategie de contenu',
                  'Production et suivi de projet',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-900/10 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/10 dark:border-white/10">
              <h3 className="text-xl font-semibold">Chiffres cles</h3>
              <div className="mt-6 grid gap-4">
                {[
                  { value: '8+', label: 'Annees de pratique' },
                  { value: '40+', label: 'Projets livres' },
                  { value: '12', label: 'Collaborations majeures' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between border-b border-white/20 pb-3"
                  >
                    <span className="text-2xl font-semibold">{stat.value}</span>
                    <span className="text-sm text-white/70">{stat.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-white/70">
                Les chiffres sont indicatifs et peuvent etre ajustes selon la
                realite professionnelle.
              </p>
            </div>
          </div>
        </section>

        <section id="experiences" className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Experiences
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
                Une selection de missions recentes
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
              Chaque mission a mis l accent sur la collaboration et la coherence
              visuelle. Les descriptions peuvent etre personnalisees avec vos
              propres realisations.
            </p>
          </div>
          <div className="mt-8 space-y-4">
            {[
              {
                title: 'Refonte d une plateforme e-commerce',
                place: 'Marque retail internationale',
                year: '2024',
                text: 'Nouvelle architecture UX et refonte du parcours achat.',
              },
              {
                title: 'Direction artistique pour un studio creatif',
                place: 'Agence digitale',
                year: '2023',
                text: 'Univers graphique complet et guidelines de production.',
              },
              {
                title: 'Identite visuelle pour une startup',
                place: 'Fintech',
                year: '2022',
                text: 'Brand system, UI kit et support marketing.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-900/10 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500">{item.place}</p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:bg-amber-200/10 dark:text-amber-200">
                    {item.year}
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-900/10 bg-white p-8 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
                Discutons de votre projet
              </h2>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                Remplir ce formulaire permet de recevoir une reponse rapide avec
                une premiere estimation.
              </p>
              <form
                name="contact"
                method="POST"
                action="/merci"
                data-netlify="true"
                netlify-honeypot="bot-field"
                className="mt-6 space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="sr-only">
                  <label>
                    Ne pas remplir: <input name="bot-field" />
                  </label>
                </p>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Nom complet
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200 dark:border-white/10 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Email
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200 dark:border-white/10 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Message
                  <textarea
                    name="message"
                    rows="4"
                    required
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200 dark:border-white/10 dark:bg-slate-900 dark:text-white"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Envoyer la demande
                </button>
              </form>
            </div>
            <div id="cv" className="rounded-2xl border border-slate-900/10 bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/10 dark:border-white/10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">
                CV
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Resume rapide</h2>
              <p className="mt-4 text-sm text-white/70">
                Le CV detaille est disponible en PDF. Il peut etre ajuste selon
                la nature du projet ou du poste vise.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <p>
                  <span className="font-semibold">Competences:</span> Design UI,
                  strategie, direction artistique, gestion de projet.
                </p>
                <p>
                  <span className="font-semibold">Outils:</span> Figma, Suite
                  Adobe, Notion, Webflow.
                </p>
                <p>
                  <span className="font-semibold">Langues:</span> Francais,
                  Anglais.
                </p>
              </div>
              <a
                href="/cv.pdf"
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-slate-100"
                download
              >
                Telecharger le CV
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer copyrightText={globalData.footerText} />
      <GradientBackground
        variant="large"
        className="fixed -top-10 opacity-30 dark:opacity-40"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}

export function getStaticProps() {
  const globalData = getGlobalData();

  return { props: { globalData } };
}
