import Heading from "../../components/ui/Heading";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PHONE } from "../../lib/media";
import ToolBubbles from "./toolbox/ToolBubbles";
import ToolFolders from "./toolbox/ToolFolders";
import "../../styles/toolbox.css";

const Toolbox = () => (
  <section id="toolbox" className="panel panel--lilac kit">
    <Heading>What’s in the toolbox</Heading>
    {useMediaQuery(PHONE) ? <ToolFolders /> : <ToolBubbles />}
  </section>
);

export default Toolbox;
