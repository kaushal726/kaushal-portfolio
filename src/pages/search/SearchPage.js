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
import Room, { optionId } from "./Room";
import "../../styles/search.css";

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
  const [steered, setSteered] = useState(false); // by the arrow keys
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const phone = useMediaQuery(PHONE);
  const hasKeyboard = useMediaQuery(HAS_KEYBOARD);
  usePageTitle("Search");

  const typed = query.trim();
  // A phone never lands on a part it leaves out, and has the main places lying around.
  const places = useMemo(() => (phone ? searchIndex.filter(({ wideOnly }) => !wideOnly) : searchIndex), [phone]);
  const results = useMemo(() => {
    if (typed) return search(places, typed).slice(0, MOST_MATCHES);
    return phone ? places.filter(({ kind }) => kind !== "System") : places;
  }, [typed, places, phone]);

  // Ready to type at once, but never open a phone's keyboard uninvited.
  useEffect(() => {
    if (hasKeyboard) inputRef.current.focus({ preventScroll: true });
  }, [hasKeyboard]);

  const type = (text) => {
    setQuery(text);
    setActive(0);
    setSteered(false);
  };

  const clear = () => {
    type("");
    inputRef.current.focus();
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      type("");
    } else if (event.key === "Enter" && (typed || steered) && results[active]) {
      navigate(results[active].to);
    } else if (/^Arrow(Up|Down)$/.test(event.key) && results.length) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSteered(true);
      if (typed || steered) setActive((index) => (index + step + results.length) % results.length);
    }
  };

  return (
    <section className="panel finder">
      <TopBar />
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
          aria-activedescendant={(typed || steered) && results.length ? optionId(places.indexOf(results[active])) : undefined}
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
        {typed && `${results.length} found`}
      </p>
      {!results.length && <NothingFound />}
      <Room places={places} results={results} typed={typed} active={active} steered={steered} phone={phone} />
    </section>
  );
};

export default SearchPage;
