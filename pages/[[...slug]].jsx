import Head from 'next/head';
import dynamic from 'next/dynamic';

const NextClientApp = dynamic(() => import('../src/NextClientApp.jsx'), {
  ssr: false,
});

export default function AppPage() {
  return (
    <>
      <Head>
        <title>RainbowOffset Printers</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <NextClientApp />
    </>
  );
}
