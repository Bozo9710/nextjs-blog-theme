import Footer from '../components/Footer';
import Header from '../components/Header';
import Layout, { GradientBackground } from '../components/Layout';
import SEO from '../components/SEO';
import { getGlobalData } from '../utils/global-data';

export default function Merci({ globalData }) {
  return (
    <Layout>
      <SEO
        title="Merci pour votre message"
        description="Confirmation de reception du formulaire de contact."
      />
      <Header name={globalData.name} />
      <main className="w-full px-6 pb-24">
        <section className="mt-10 rounded-3xl border border-slate-900/10 bg-white p-10 text-center shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Message recu
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">
            Merci pour la prise de contact
          </h1>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Une reponse sera envoyee rapidement. En attendant, la page d accueil
            reste disponible pour explorer le portfolio.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Retour a l accueil
          </a>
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
