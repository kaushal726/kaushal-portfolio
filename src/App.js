import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { postPath, routes } from "./content/site";
import AboutPage from "./pages/about/AboutPage";
import CommunityPage from "./pages/community/CommunityPage";
import PostPage from "./pages/community/PostPage";
import PostReviewPage from "./pages/community/review/PostReviewPage";
import WritePage from "./pages/community/write/WritePage";
import ContactPage from "./pages/contact/ContactPage";
import EbillxPage from "./pages/ebillx/EbillxPage";
import GuestbookPage from "./pages/guestbook/GuestbookPage";
import ReviewPage from "./pages/guestbook/review/ReviewPage";
import HomePage from "./pages/home/HomePage";
import NotFoundPage from "./pages/notFound/NotFoundPage";
import PrivacyPage from "./pages/privacy/PrivacyPage";
import SearchPage from "./pages/search/SearchPage";
import WorkPage from "./pages/work/WorkPage";

const OLD_WORK_PATH = "/project"; // links shared from the previous version of the site

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.about} element={<AboutPage />} />
        <Route path={routes.work} element={<WorkPage />} />
        <Route path={routes.ebillx} element={<EbillxPage />} />
        <Route path={routes.community} element={<CommunityPage />} />
        <Route path={routes.communityWrite} element={<WritePage />} />
        <Route path={routes.communityReview} element={<PostReviewPage />} />
        <Route path={postPath(":id")} element={<PostPage />} />
        <Route path={routes.guestbook} element={<GuestbookPage />} />
        <Route path={routes.guestbookReview} element={<ReviewPage />} />
        <Route path={routes.contact} element={<ContactPage />} />
        <Route path={routes.privacy} element={<PrivacyPage />} />
        <Route path={routes.search} element={<SearchPage />} />
        <Route path={OLD_WORK_PATH} element={<Navigate to={routes.work} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
