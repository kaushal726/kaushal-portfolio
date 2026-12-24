import { useState } from "react";
import Heading from "../../components/ui/Heading";
import SmallNumbers from "../../components/ui/SmallNumbers";
import { systemLayers } from "../../content/ebillx";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import SystemMetro from "./SystemMetro";
import SystemRide from "./SystemRide";
import "../../styles/systemMap.css";

const TOO_NARROW_FOR_THE_MAP = "(max-width: 1000px)";
const LINE_COLORS = ["#ffffff", "#ffc933", "#9fdcbb", "#8cbbff"];

const stops = systemLayers.flatMap(({ title, parts }, layer) =>
  parts.map((part) => ({ ...part, layer, layerTitle: title, color: LINE_COLORS[layer] }))
);

/** Every part of e-BillX as a stop on one line, with a request for a train. */
const SystemMap = () => {
  const riding = useMediaQuery(TOO_NARROW_FOR_THE_MAP);
  const [open, setOpen] = useState(0);
  const Map = riding ? SystemRide : SystemMetro;

  return (
    <section className="panel panel--dark">
      <Heading>The whole system</Heading>
      <p className="lead">
        {riding ? "Ride along with one request." : "A request runs down this line. Pick a stop to see what happens there."}
      </p>
      <Map stops={stops} open={open} onOpen={setOpen} />
      <SmallNumbers />
    </section>
  );
};

export default SystemMap;
