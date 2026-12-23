export const links = {
  email: "kausraj11@gmail.com",
  github: "https://github.com/kaushal726",
  linkedin: "https://www.linkedin.com/in/kaushal-raj-074673213",
  resume:
    "https://docs.google.com/document/d/1ah_2XrpLrWpvW9iAySFVL4mey1QvOWxWqU6Gbj67Lp0/edit?usp=sharing",
  knowledgeBank: "https://kaushal726.github.io/self-learning/",
  ebillxDemo: "https://e-bill-rd3p.onrender.com/login",
  ebillxFrontend: "https://github.com/kaushal726/e-bill-fe",
};

export const mailto = `mailto:${links.email}`;

export const routes = {
  home: "/",
  about: "/about",
  work: "/work",
  ebillx: "/work/e-billx",
  contact: "/contact",
  search: "/search",
};

export const navigation = [
  { label: "Home", to: routes.home, icon: "home" },
  { label: "About", to: routes.about, icon: "person" },
  { label: "Work", to: routes.work, icon: "briefcase" },
  { label: "Contact", to: routes.contact, icon: "mail" },
  { label: "Search", to: routes.search, icon: "search" },
];

// Public browser keys for EmailJS, the same ones the old contact form used.
export const emailJs = {
  serviceId: "service_86joc1d",
  templateId: "template_16sp5v4",
  publicKey: "Iq8MAMWZJQD1KCqT_",
};
