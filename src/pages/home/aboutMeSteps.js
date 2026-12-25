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

// A step without a `card` shows the main pieces of work.
export const aboutMeSteps = [
  {
    title: "What I’ve worked on",
    text: "Three things to look at first. Pick one, and it opens with the problem and how I solved it.",
  },
  {
    title: "What I’m into",
    text: "I’m an AI engineering enthusiast. I’m still learning it, so I don’t call it expertise yet.",
    card: { icon: "atom", title: "On my list", note: "AI comes first", status: "Enthusiast" },
    body: (
      <Lines
        icon="arrowRight"
        items={[
          ["AI engineering", "Main focus"],
          ["Generative AI", "Learning"],
          ["Video streaming", "Learning"],
          ["Firebase", "Learning"],
        ]}
      />
    ),
  },
  {
    title: "What I write down",
    text: "Whatever I learn goes into my knowledge bank, a public site of notes. If you want to learn something, start there.",
    card: { icon: "lookup", title: "Knowledge bank", note: "Open to everyone", status: "Public" },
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
    card: { icon: "loop", title: "Runs without me", note: "Scripts and pipelines", status: "DevOps" },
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
    text: "The data first, then the API, and the screen last.",
    card: { icon: "flow", title: "A new feature", note: "The order I build it in", status: "Method" },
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
    card: { icon: "leaf", title: "When I have to choose", note: "Left wins", status: "Values" },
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
    card: { icon: "person", title: "Kaushal Raj", note: "Full-stack and DevOps", status: "Hello" },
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
