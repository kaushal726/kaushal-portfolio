import ButtonLink from "../../components/ui/ButtonLink";
import Icon from "../../components/ui/Icon";
import { links } from "../../content/site";

// Lines appear one after another; `order` is a line's place in that queue.
const Lines = ({ items, icon = "check" }) =>
  items.map(([label, value], index) => (
    <div key={label} className="me-line me-in" style={{ "--order": index + 1 }}>
      <span className="me-line__label">
        <span className="me-line__icon">
          <Icon name={icon} size={14} stroke={3} />
        </span>
        {label}
      </span>
      <span className="me-line__value">{value}</span>
    </div>
  ));

export const aboutMeSteps = [
  {
    title: "What I’m learning now",
    text: "AI engineering, next to my full-time work. I’m still learning it, so I call it learning and not expertise.",
    background: "#E9E4FF",
    stage:
      "radial-gradient(circle at 18% 15%, #A98BFF, transparent 55%), radial-gradient(circle at 90% 85%, #B9F0E4, transparent 60%), #D3C8FF",
    card: { icon: "atom", title: "On my list", note: "Next to my full-time job", status: "Learning", ink: "#4A2A9E", tint: "#E9E4FF" },
    body: (
      <Lines
        icon="arrowRight"
        items={[
          ["AI engineering", "Main focus"],
          ["Generative AI", "Exploring"],
          ["Video streaming", "Exploring"],
          ["Firebase", "Exploring"],
        ]}
      />
    ),
  },
  {
    title: "What I write down",
    text: "Whatever I learn goes into my knowledge bank, a public site of notes. If you want to learn something, start there.",
    background: "#FFE3EC",
    stage:
      "radial-gradient(circle at 80% 15%, #FF9DB8, transparent 55%), radial-gradient(circle at 10% 90%, #BCD6FF, transparent 60%), #FFC9D8",
    card: { icon: "lookup", title: "Knowledge bank", note: "Open to everyone", status: "Public", ink: "#861B40", tint: "#FFDFE8" },
    body: (
      <>
        <Lines
          items={[
            ["Front end", "JavaScript, React"],
            ["Back end", "Node.js, databases"],
            ["Systems", "DevOps, offline"],
            ["AI", "Prompts and tools"],
          ]}
        />
        <div className="me-link me-in" style={{ "--order": 5 }}>
          <ButtonLink href={links.knowledgeBank} icon="arrowOut">
            Read my notes
          </ButtonLink>
        </div>
      </>
    ),
  },
  {
    title: "What I automate",
    text: "If my laptop can do a job by itself, it should. I set it up once, and then I forget about it.",
    background: "#DFF4F4",
    stage:
      "radial-gradient(circle at 15% 80%, #5FC4C9, transparent 55%), radial-gradient(circle at 85% 15%, #C5DBFF, transparent 60%), #C2E9EA",
    card: { icon: "loop", title: "Runs without me", note: "Scripts and pipelines", status: "DevOps", ink: "#0A5560", tint: "#D3F0F1" },
    body: (
      <Lines
        items={[
          ["Database backups", "Every day"],
          ["Tests and builds", "Every push"],
          ["Going live", "Every push"],
          ["Laptop settings", "Automatic"],
        ]}
      />
    ),
  },
  {
    title: "How I start",
    text: "Data first, screen last. A good schema makes everything after it easier, and a bad one follows you for years.",
    background: "#FFF1C4",
    stage:
      "radial-gradient(circle at 80% 20%, #FFC933, transparent 55%), radial-gradient(circle at 10% 90%, #9EDCDE, transparent 60%), #FFE48A",
    card: { icon: "flow", title: "A new feature", note: "The order I build it in", status: "Method", ink: "#6B4A00", tint: "#FFF1C4" },
    body: (
      <Lines
        items={[
          ["The data", "What must be true"],
          ["The API", "What is allowed"],
          ["The screen", "What you see"],
          ["The release", "What stays up"],
        ]}
      />
    ),
  },
  {
    title: "What I care about",
    text: "Boring code that reads well beats clever code nobody can debug at 2am.",
    background: "#DDF3E4",
    stage:
      "radial-gradient(circle at 20% 20%, #6FD394, transparent 55%), radial-gradient(circle at 90% 80%, #FFE48A, transparent 60%), #B9E8C8",
    card: { icon: "leaf", title: "When I have to choose", note: "Left wins", status: "Values", ink: "#0F5130", tint: "#DDF3E4" },
    body: (
      <Lines
        items={[
          ["Clear", "over clever"],
          ["The whole thing", "over one layer"],
          ["Error states", "over demos"],
        ]}
      />
    ),
  },
  {
    title: "Working with me",
    text: "Tell me the problem before the solution. I’ll tell you how I’d build it, and where it could go wrong.",
    background: "#FFDFE8",
    stage:
      "radial-gradient(circle at 80% 80%, #FF7FA3, transparent 55%), radial-gradient(circle at 10% 10%, #FFE48A, transparent 55%), #FFBFD0",
    card: { icon: "person", title: "Kaushal Raj", note: "Full-stack and DevOps", status: "Hello", ink: "#861B40", tint: "#FFDFE8" },
    body: (
      <Lines
        items={[
          ["Now at", "Zillout"],
          ["Based in", "India"],
          ["Open to", "Collaboration"],
        ]}
      />
    ),
  },
];
