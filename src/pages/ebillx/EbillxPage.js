import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import CtaPanel from "../../components/ui/CtaPanel";
import Heading from "../../components/ui/Heading";
import WideOnly from "../../components/ui/WideOnly";
import { headlineNumbers } from "../../content/ebillx";
import { links, routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import AttackDemo from "./AttackDemo";
import Collections from "./Collections";
import DatabaseSafety from "./DatabaseSafety";
import Endpoints from "./Endpoints";
import MonolithChoice from "./MonolithChoice";
import ScalingPlan from "./ScalingPlan";
import ShopDay from "./ShopDay";
import SystemMap from "./SystemMap";
import TransactionDemo from "./TransactionDemo";
import "../../styles/ebillx.css";
import "../../styles/ebillxData.css";
import "../../styles/ebillxRules.css";
import "../../styles/ebillxSecurity.css";

const HERO_COLORS = ["#0F6B45", "#1F9A63", "#063B26", "#6FD394", "#0B5436"];

const ExampleRequest = () => (
  <pre className="terminal wide-only" data-reveal>
    <b className="code-green">POST</b>
    {" /api/sale/create\n"}
    <span className="code-muted">{"{ items: [3], paidAmount: 575 }"}</span>
    <hr />
    <b className="code-yellow">201</b>
    {" Sale created successfully\n{\n  invoiceNumber: "}
    <span className="code-blue">"26-27/008"</span>
    {",\n  totalAmount: "}
    <span className="code-aqua">1575</span>
    {",\n  paymentStatus: "}
    <span className="code-blue">"partial"</span>
    {"\n}"}
  </pre>
);

const EbillxPage = () => {
  usePageTitle("e-BillX architecture");

  return (
    <>
      <PageHero colors={HERO_COLORS}>
        <div className="ebillx-hero">
          <div>
            <Heading as="h1" className="display">
              e‑BillX
            </Heading>
            <p className="lead">
              Billing, stock, dues and staff salaries for many shops on one database, and no bill that is ever half
              saved. I built the backend.
            </p>
            <div className="row ebillx-hero__actions">
              <ButtonLink href={links.ebillxDemo} icon="arrowOut" light>
                Open live demo
              </ButtonLink>
              <ButtonLink href={links.ebillxFrontend} icon="arrowOut">
                Frontend on GitHub
              </ButtonLink>
            </div>
            <p className="ebillx-hero__note">The backend repository is private, so this page explains how it works.</p>
          </div>
          <ExampleRequest />
        </div>
      </PageHero>
      <section className="panel" style={{ "--tint": "#DDF3E4" }}>
        <div className="numbers">
          {headlineNumbers.map(({ value, label, short }) => (
            <div key={label} data-reveal>
              <b>{value}</b>
              <p className="wide-only">{label}</p>
              <p className="phone-only">{short}</p>
            </div>
          ))}
        </div>
      </section>
      <ShopDay />
      <SystemMap />
      <WideOnly>
        <MonolithChoice />
        <Endpoints />
        <Collections />
      </WideOnly>
      <DatabaseSafety />
      <TransactionDemo />
      <AttackDemo />
      <ScalingPlan />
      <CtaPanel to={routes.contact} color="#93D9DB">
        Would you build it differently? Tell me.
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default EbillxPage;
