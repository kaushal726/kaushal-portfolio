import { useEffect, useState } from "react";
import Icon from "../../components/ui/Icon";
import Portrait from "../../components/ui/Portrait";
import { links, mailto } from "../../content/site";
import { useNow } from "../../hooks/useNow";
import { timeInIndia } from "../../lib/time";

const COPIED_FOR = 2200;

const useCopyEmail = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
    } catch {
      window.location.href = mailto; // no clipboard here, so open the mail app instead
    }
  };

  return { copied, copy };
};

/** The email address on an envelope: his photo on the stamp, the time in India on the postmark. Pressing it copies the address. */
const EmailEnvelope = () => {
  const now = useNow();
  const { copied, copy } = useCopyEmail();

  return (
    <button type="button" className={`mail ${copied ? "is-copied" : ""}`} onClick={copy}>
      <span className="mail__paper">
        <span className="mail__stamp">
          <span>
            <Portrait sizes="(max-width: 760px) 130px, 180px" loading="lazy" />
          </span>
        </span>
        <span className="mail__mark">
          <b>{timeInIndia(now)}</b>
          India
        </span>
        <span className="mail__address">
          <small>Kaushal Raj</small>
          <b>{links.email}</b>
        </span>
        <span className="button" aria-live="polite">
          <Icon name={copied ? "check" : "copy"} size={18} />
          {copied ? "Email copied" : "Copy my email"}
        </span>
      </span>
    </button>
  );
};

export default EmailEnvelope;
