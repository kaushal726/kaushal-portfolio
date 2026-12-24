import { NavLink } from "react-router-dom";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useUser } from "../../hooks/useUser";
import { signOut } from "../../lib/session";
import Heading from "../ui/Heading";
import Notice from "../ui/Notice";
import SignIn from "../ui/SignIn";
import PageHero from "./PageHero";
import "../../styles/ownerPage.css";


/** The frame of the pages only the owner may use. The API checks the account again on every request. */
const OwnerPage = ({ title, children }) => {
  const user = useUser();
  usePageTitle(title);

  return (
    <>
      <PageHero className="hero--short">
        <Heading as="h1" className="display">
          {title}
        </Heading>
        <nav className="row owner-hero__pages" aria-label="Review">
          <NavLink className="pill" to={routes.communityReview}>
            Posts
          </NavLink>
          <NavLink className="pill" to={routes.guestbookReview}>
            Notes
          </NavLink>
        </nav>
      </PageHero>
      {user?.isOwner ? (
        children
      ) : (
        <section className="panel">
          {user ? (
            <Notice text="This account can’t review anything.">
              <button type="button" className="button" onClick={signOut}>
                Sign out
              </button>
            </Notice>
          ) : (
            <Notice text="Sign in as the owner to review.">
              <SignIn />
            </Notice>
          )}
        </section>
      )}
    </>
  );
};

export default OwnerPage;
