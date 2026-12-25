import { useState } from "react";
import Icon from "../../components/ui/Icon";
import { readOwnNote } from "../../hooks/useWall";
import { useUser } from "../../hooks/useUser";
import { readDraft } from "../../lib/draft";

const hasDraft = () => {
  const { title, body } = readDraft();
  return Boolean(title.trim() || body.trim());
};

/** What this site has really kept in the visitor's own browser, read when the page opens. */
const OnThisDevice = () => {
  const user = useUser();
  const [kept] = useState(() => ({ draft: hasDraft(), note: Boolean(readOwnNote()) }));

  const items = [
    { icon: "person", label: "Your sign-in", value: user ? user.name : "Not signed in", on: Boolean(user) },
    { icon: "pen", label: "Unsent draft", value: kept.draft ? "Saved" : "None", on: kept.draft },
    { icon: "note", label: "Waiting note", value: kept.note ? "Saved" : "None", on: kept.note },
  ];

  return (
    <section className="device" aria-labelledby="device-title">
      <h2 id="device-title">In your browser right now</h2>
      <dl>
        {items.map(({ icon, label, value, on }) => (
          <div key={label} className={on ? "is-on" : undefined}>
            <dt>
              <Icon name={icon} size={20} />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default OnThisDevice;
