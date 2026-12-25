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
  community: "/community",
  communityWrite: "/community/write",
  communityReview: "/community/review",
  guestbook: "/guestbook",
  guestbookReview: "/guestbook/review",
  contact: "/contact",
  search: "/search",
  privacy: "/privacy",
};

export const jobsPath = `${routes.about}#jobs`;
export const postPath = (id) => `${routes.community}/${id}`;
export const editPath = (id) => `${routes.communityWrite}?edit=${id}`;

// `inMenu` pages sit behind "More" in the bar on a phone.
export const navigation = [
  { label: "Home", to: routes.home, icon: "home" },
  { label: "About", to: routes.about, icon: "smile", inMenu: true },
  { label: "Projects", to: routes.work, icon: "briefcase" },
  { label: "Community", to: routes.community, icon: "chat" },
  { label: "Guestbook", to: routes.guestbook, icon: "note", inMenu: true },
  { label: "Contact", to: routes.contact, icon: "mail" },
  { label: "Search", to: routes.search, icon: "search", inMenu: true },
];

// Public browser keys for EmailJS, the same ones the old contact form used.
export const emailJs = {
  serviceId: "service_86joc1d",
  templateId: "template_16sp5v4",
  publicKey: "Iq8MAMWZJQD1KCqT_",
};
