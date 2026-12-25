import { useState } from "react";
import Heading from "../../components/ui/Heading";
import MyPart from "../../components/ui/MyPart";
import Photo from "../../components/ui/Photo";
import PhoneList from "../../components/ui/PhoneList";
import { architectures } from "../../content/architectures";
import "../../styles/shelf.css";

const COLORS = ["#ffd23f", "#a9c8ff", "#9fe3bf", "#ffb3c5"];

const phoneItems = architectures.map(({ name, tagline, ...rest }) => ({ title: name, note: tagline, ...rest }));
const SHOWN_ON_PHONE = 4;

const Stack = ({ stack }) => (
  <div className="row shelf__stack">
    {stack.map((item) => (
      <span key={item} className="tag">
        {item}
      </span>
    ))}
  </div>
);

const Details = ({ text, part, stack, photo }) => (
  <>
    <Photo className="shelf__sheet-photo" photo={photo} sizes="90vw" />
    <p>{text}</p>
    <MyPart>{part}</MyPart>
    <Stack stack={stack} />
  </>
);

/** Folders on a shelf: pull one out and it opens. */
const Shelf = () => {
  const [open, setOpen] = useState(0);

  return (
    <ul className="shelf" style={{ "--shut-ones": architectures.length - 1 }}>
      {architectures.map(({ name, tagline, text, part, stack, photo }, index) => {
        const isOpen = index === open;
        return (
          <li key={name} className={isOpen ? "is-open" : ""} style={{ "--folder": COLORS[index % COLORS.length] }}>
            <button type="button" aria-expanded={isOpen} disabled={isOpen} onClick={() => setOpen(index)}>
              {name}
            </button>
            <article aria-hidden={!isOpen}>
              <Photo
                className="shelf__photo"
                photo={photo}
                sizes="(max-width: 1023px) 290px, (max-width: 1600px) 550px, 834px"
              />
              <div>
                <h3>{name}</h3>
                <p className="shelf__tagline">{tagline}</p>
                <p>{text}</p>
                <MyPart>{part}</MyPart>
                <Stack stack={stack} />
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
};

const ArchitectureShelf = () => (
  <section id="architectures" className="panel panel--lilac shelf-section">
    <Heading>Architectures I’ve built with</Heading>
    <PhoneList items={phoneItems} limit={SHOWN_ON_PHONE} renderSheet={Details}>
      <Shelf />
    </PhoneList>
  </section>
);

export default ArchitectureShelf;
