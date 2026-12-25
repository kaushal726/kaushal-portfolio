import { useRef, useState } from "react";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import { skillKeys } from "../../content/skillKeys";
import { useSeen } from "../../hooks/useSeen";
import "../../styles/whatIDo.css";

const WhatIDo = () => {
  const [open, setOpen] = useState(0);
  const ref = useRef(null);
  const seen = useSeen(ref); // the other photos load once someone is there, so a press shows them at once
  const { key: name, title, text, stack, color } = skillKeys[open];

  return (
    <section ref={ref} className="panel panel--sky">
      <Heading>What I do</Heading>
      <div className="what">
        <div className={`keys ${seen ? "is-seen" : ""}`} role="group" aria-label="What I do">
          {skillKeys.map((skill, index) => (
            <button
              key={skill.key}
              type="button"
              className="key"
              aria-pressed={index === open}
              style={{ "--order": index, "--key": skill.color }}
              onClick={() => setOpen(index)}
            >
              <span className="key__icon">
                <Icon name={skill.icon} size={24} />
              </span>
              {skill.key}
            </button>
          ))}
        </div>
        <div className="screen" style={{ "--stage-ink": color }}>
          <div className="screen__stage">
            {skillKeys.map(({ key, photo, alt }, index) => {
              const isOpen = index === open;
              return (
                (seen || isOpen) && (
                  <Photo
                    key={key}
                    className={isOpen ? "is-open" : ""}
                    photo={photo}
                    sizes="(max-width: 760px) 80vw, 50vw"
                    alt={isOpen ? alt : ""}
                    aria-hidden={!isOpen}
                  />
                )
              );
            })}
          </div>
          <div key={name} className="screen__words" aria-live="polite">
            <h3>{title}</h3>
            <p>{text}</p>
            <ul aria-label="Built with">
              {stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
