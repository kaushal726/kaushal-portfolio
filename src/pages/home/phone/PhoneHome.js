import { forwardRef } from "react";
import ArchitectureDrawer from "../ArchitectureDrawer";
import PhoneAbout from "./PhoneAbout";
import PhoneIntro from "./PhoneIntro";
import PhoneNow from "./PhoneNow";
import "../../../styles/phoneHome.css";

/** Home on phones: one idea per soft panel, with the details in sheets. */
const PhoneHome = forwardRef((_, ref) => (
  <>
    <PhoneIntro ref={ref} />
    <PhoneAbout />
    <ArchitectureDrawer />
    <PhoneNow />
  </>
));

export default PhoneHome;
