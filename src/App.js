import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { routes } from "./content/site";
import AboutPage from "./pages/about/AboutPage";
import ContactPage from "./pages/contact/ContactPage";
import EbillxPage from "./pages/ebillx/EbillxPage";
import HomePage from "./pages/home/HomePage";
import NotFoundPage from "./pages/notFound/NotFoundPage";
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
        <Route path={routes.contact} element={<ContactPage />} />
        <Route path={routes.search} element={<SearchPage />} />
        <Route path={OLD_WORK_PATH} element={<Navigate to={routes.work} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
