import { useEffect } from "react";
import Head from "@docusaurus/Head";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";

import { RECPS_2027_URL } from "@site/src/components/Events/events";

export default function ReCPS2027Redirect() {
  useEffect(() => {
    window.location.replace(RECPS_2027_URL);
  }, []);

  return (
    <Layout
      title="ReCPS 2027 at DATE"
      description="Find ReCPS 2027 workshop details on the Reactor Model website."
    >
      <Head>
        <link rel="canonical" href={RECPS_2027_URL} />
        <meta property="og:url" content={RECPS_2027_URL} />
      </Head>
      <main className="container margin-vert--lg">
        <Heading as="h1">ReCPS 2027 at DATE</Heading>
        <p>
          <a href={RECPS_2027_URL}>Visit the ReCPS 2027 workshop website</a>
        </p>
      </main>
    </Layout>
  );
}
