import { useRef, useState } from "react";
import Heading from "../../components/ui/Heading";
import MyPart from "../../components/ui/MyPart";
import Photo from "../../components/ui/Photo";
import { architectures } from "../../content/architectures";
import { useSeen } from "../../hooks/useSeen";
import "../../styles/drawer.css";

const COLORS = ["#ffd04d", "#8fdcae", "#a9c6ff", "#ffb7c9", "#c9bcf8", "#86d6d8", "#ffe39a", "#b9e4c6"];
const LAST = architectures.length - 1;

/** The architectures as folders in a drawer. Press a tab and the folders in front of it slide down out of the way. */
const ArchitectureDrawer = () => {
  const [open, setOpen] = useState(LAST);
  const ref = useRef(null);
  const seen = useSeen(ref); // the folders drop in once someone is there

  return (
    <section id="architectures" className="panel drawer-section">
      <Heading>Architectures I’ve built with</Heading>
      <div ref={ref} className={`files ${seen ? "is-seen" : ""}`} style={{ "--count": architectures.length }}>
        {architectures.map(({ name, tagline, text, part, stack, photo }, index) => (
          <article
            key={name}
            className={`file ${index === open ? "is-open" : ""} ${index > open ? "is-down" : ""}`}
            style={{
              "--index": index,
              "--of-four": index % 4, // which tab place it takes when four or two fit side by side
              "--of-two": index % 2,
              "--away": Math.abs(index - open),
              "--color": COLORS[index % COLORS.length],
            }}
          >
            <h3>
              <button type="button" aria-expanded={index === open} onClick={() => setOpen(index)}>
                {name}
              </button>
            </h3>
            <div className="file__paper">
              <div className="file__words">
                <p className="file__tagline">{tagline}</p>
                <p>{text}</p>
                <MyPart>{part}</MyPart>
                <ul>
                  {stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <Photo
                className="file__photo"
                photo={photo}
                sizes="(max-width: 760px) 300px, (max-width: 1300px) 46vw, 600px"
              />
            </div>
          </article>
        ))}
        <div className="files__front" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
};

export default ArchitectureDrawer;
