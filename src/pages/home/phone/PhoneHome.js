import { forwardRef } from "react";
import ArchitectureList from "../../../components/ui/ArchitectureList";
import PhoneAbout from "./PhoneAbout";
import PhoneIntro from "./PhoneIntro";
import PhoneNow from "./PhoneNow";
import "../../../styles/phoneHome.css";

/** Home on phones: one idea per soft panel, with the details in sheets. */
const PhoneHome = forwardRef((_, ref) => (
  <>
    <PhoneIntro ref={ref} />
    <section id="architectures" className="panel panel--dark phone">
      <h2>Architectures I’ve built with</h2>
      <ArchitectureList limit={4} />
    </section>
    <PhoneAbout />
    <PhoneNow />
  </>
));

export default PhoneHome;
