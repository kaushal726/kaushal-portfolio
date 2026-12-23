import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../../components/layout/TopBar";
import ButtonLink from "../../components/ui/ButtonLink";
import Icon from "../../components/ui/Icon";
import { searchIndex, suggestions } from "../../content/searchIndex";
import { routes } from "../../content/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageTitle } from "../../hooks/usePageTitle";
import { PHONE } from "../../lib/media";
import { search } from "../../lib/search";
import ResultList, { optionId } from "./ResultList";
import ResultPreview from "./ResultPreview";
import "../../styles/search.css";

const HAS_PREVIEW = "(min-width: 1001px)";
const HAS_KEYBOARD = "(hover: hover) and (pointer: fine)";
const MOST_MATCHES = 8;

const NothingFound = () => (
  <div className="finder__empty">
    <b>Nothing for that, yet.</b>
    <p>Ask me directly and I’ll point you to it.</p>
    <ButtonLink to={routes.contact}>Ask me</ButtonLink>
  </div>
);

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const usedArrows = useRef(false);
  const navigate = useNavigate();
  const phone = useMediaQuery(PHONE);
  const hasPreview = useMediaQuery(HAS_PREVIEW);
  const hasKeyboard = useMediaQuery(HAS_KEYBOARD);
  usePageTitle("Search");

  const results = useMemo(() => {
    // A phone browses the main places only, and never lands on a part it leaves out.
    const typed = query.trim();
    const places = phone ? searchIndex.filter(({ kind, wideOnly }) => !wideOnly && (typed || kind !== "System")) : searchIndex;
    const found = search(places, query);
    return typed ? found.slice(0, MOST_MATCHES) : found;
  }, [query, phone]);

  // Ready to type at once, but never open a phone's keyboard uninvited.
  useEffect(() => {
    if (hasKeyboard) inputRef.current.focus({ preventScroll: true });
  }, [hasKeyboard]);

  useEffect(() => {
    if (usedArrows.current) listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
    usedArrows.current = false;
  }, [active]);

  const type = (text) => {
    setQuery(text);
    setActive(0);
  };

  const clear = () => {
    type("");
    inputRef.current.focus();
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      type("");
    } else if (event.key === "Enter" && results[active]) {
      navigate(results[active].to);
    } else if (/^Arrow(Up|Down)$/.test(event.key) && results.length) {
      event.preventDefault();
      usedArrows.current = true;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + results.length) % results.length);
    }
  };

  return (
    <section className="panel finder" style={{ "--tint": "#F4F3F6" }}>
      <TopBar ink />
      <h1 className="finder__title">Search</h1>
      <div className="finder__field">
        <Icon name="search" size={24} stroke={2.4} />
        <input
          ref={inputRef}
          id="search"
          type="search"
          autoComplete="off"
          spellCheck="false"
          aria-label="Search this site"
          placeholder="What are you looking for?"
          value={query}
          onChange={(event) => type(event.target.value)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="results"
          aria-activedescendant={results.length ? optionId(active) : undefined}
        />
        {query && (
          <button type="button" className="finder__clear" aria-label="Clear" onClick={clear}>
            <Icon name="close" size={22} />
          </button>
        )}
      </div>
      <div className="finder__try">
        <span>Try</span>
        {suggestions.map((text) => (
          <button key={text} type="button" onClick={() => type(text)}>
            {text}
          </button>
        ))}
      </div>
      <p className="finder__count" aria-live="polite">
        {query.trim() && `${results.length} found`}
      </p>
      {results.length ? (
        <div className={`finder__columns ${query.trim() ? "" : "finder__columns--browsing"}`}>
          <ResultList ref={listRef} results={results} query={query} active={active} onPoint={setActive} />
          {hasPreview && <ResultPreview entry={results[active]} />}
        </div>
      ) : (
        <NothingFound />
      )}
    </section>
  );
};

export default SearchPage;
