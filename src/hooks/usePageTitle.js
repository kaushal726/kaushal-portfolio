import { useEffect } from "react";

const SITE_NAME = "Kaushal Raj";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME}, full-stack developer`;
  }, [title]);
}
