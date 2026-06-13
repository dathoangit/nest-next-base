import Head from 'next/head';
import { AppShell } from 'src/components/layout/AppShell';
import { HomePageContent } from 'src/components/home/HomePageContent';

export default function IndexPage() {
  return (
    <>
      <Head>
        <title>Base App Home</title>
        <meta
          name="description"
          content="Base web app shell connected to backend API."
        />
      </Head>
      <AppShell>
        <HomePageContent />
      </AppShell>
    </>
  );
}
