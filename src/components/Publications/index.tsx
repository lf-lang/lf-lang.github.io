import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import clsx from "clsx";
import { NotablePaper } from "./notable";
import {
  copypastaPublications,
  copypastaTalks,
  copypastaPress,
} from "./copypasta";

const notablePapers = [
  {
    conference: "TECS 21",
    title: "Toward a Lingua Franca for Deterministic Concurrent Systems",
    authors:
      "Marten Lohstroh, Christian Menard, Soroush Bateni, Edward A. Lee.",
    abstract:
      "Many programming languages and programming frameworks focus on parallel and distributed computing. Several frameworks are based on actors, which provide a more disciplined model for concurrency than threads. The interactions between actors, however, if not constrained, admit nondeterminism. As a consequence, actor programs may exhibit unintended behaviors and are less amenable to rigorous testing. We show that nondeterminism can be handled in a number of ways, surveying dataflow dialects, process networks, synchronous-reactive models, and discrete-event models. These existing approaches, however, tend to require centralized control, pose challenges to modular system design, or introduce a single point of failure. We describe “reactors,” a new coordination model that combines ideas from several of these approaches to enable determinism while preserving much of the style of actors. Reactors promote modularity and allow for distributed execution. By using a logical model of time that can be associated with physical time, reactors also provide control over timing. Reactors also expose parallelism that can be exploited on multicore machines and in distributed configurations without compromising determinacy.",
    doilink: "https://dl.acm.org/doi/10.1145/3448128",
    pdflink: "https://dl.acm.org/doi/pdf/10.1145/3448128",
  },
];

export default () => {
  return (
    <Layout title="Publications" description="Intuitive concurrent programming in any language">
      <div className="section">
        <div className="container">
          <Heading
            as="h2"
            className={clsx("margin-bottom--lg", "text--center")}
          >
            Main (First) Lingua Franca Publication
          </Heading>
          {notablePapers.map((value) => (
            <NotablePaper {...value} />
          ))}
        </div>
      </div>

      {/*TODO: Use the .bib file instead, or at least make this more modular, or use Markdown??? */}
      <div className="section sectionAlt">
        <div className="container">
          <Heading
            as="h2"
            className={clsx("margin-bottom--lg", "text--center")}
          >
            All Publications
          </Heading>
          {copypastaPublications}
        </div>
      </div>

      <div className="section">
        <div className="container">
          <Heading
            as="h2"
            className={clsx("margin-bottom--lg", "text--center")}
          >
            Presentations
          </Heading>
          {copypastaTalks}
        </div>
      </div>
      <div className="section sectionAlt">
        <div className="container">
          <Heading
            as="h2"
            className={clsx("margin-bottom--lg", "text--center")}
          >
            Press Coverage
          </Heading>
          {copypastaPress}
        </div>
      </div>
    </Layout>
  );
};
