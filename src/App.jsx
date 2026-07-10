import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import HomePage from "./features/homePage/ui/HomePage";
import AboutUs from "./features/aboutUs/ui/AboutUs";
import ContactUs from "./features/contactUs/ui/ContactUs";
import NotFound from "./features/NotFound/NotFound";
import AllArticles from "./features/allArticles/ui/allArticles";
import Jobs from "./features/jobs/ui/Jobs";
import Faq from "./features/faq/Faq";

import EditArticle from "./features/editArticle/EditArticle";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import RegisterPage from "./features/auth/register/ui/RegisterPage";
import LoginPage from "./features/auth/login/ui/Login";
import UsersPage from "./features/auth/usersServices/ui/UsersPage";
import ArticleDetails from "./features/articleDetails/ArticleDetails";
import "sweetalert2/dist/sweetalert2.min.css";
import PageWrapper from "./shared/ui/PageWrapper/PageWrapper";
import ViewCurrentProfile from "./features/auth/usersServices/currentProfile/ViewCurrentProfile";
import Dashboard from "./features/dashboard/Dashboard";
import DashboardHome from "./features/dashboard/DashboardHome";
import ArticlesPage from "./features/dashboard/ArticlesPage";
import FAQsPage from "./features/dashboard/FAQsPage";
import AddArticle from "./features/addArticle/AddArticle";
import LatestFiveUsers from "./features/dashboard/LatestFiveUsers";

// استورد صفحات الداشبورد

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark-mode");
    }
  }, []);

  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
    });
  }, []);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          }
        />
        <Route
          path="/AboutUs"
          element={
            <PageWrapper>
              <AboutUs />
            </PageWrapper>
          }
        />
        <Route
          path="/ContactUs"
          element={
            <PageWrapper>
              <ContactUs />
            </PageWrapper>
          }
        />
        <Route
          path="/AllArticles"
          element={
            <PageWrapper>
              <AllArticles />
            </PageWrapper>
          }
        />
        <Route
          path="/Jobs"
          element={
            <PageWrapper>
              <Jobs />
            </PageWrapper>
          }
        />
        <Route
          path="/faq"
          element={
            <PageWrapper>
              <Faq />
            </PageWrapper>
          }
        />
        <Route
          path="/AddArticle"
          element={
            <PageWrapper>
              <AddArticle />
            </PageWrapper>
          }
        />
        <Route
          path="/editArticle/:id"
          element={
            <PageWrapper>
              <EditArticle />
            </PageWrapper>
          }
        />
        <Route
          path="/users"
          element={
            <PageWrapper>
              <UsersPage />
            </PageWrapper>
          }
        />
        <Route
          path="/articleDetails/:id"
          element={
            <PageWrapper>
              <ArticleDetails />
            </PageWrapper>
          }
        />
        <Route
          path="/registerPage"
          element={
            <PageWrapper>
              <RegisterPage />
            </PageWrapper>
          }
        />
        <Route
          path="/loginPage"
          element={
            <PageWrapper>
              <LoginPage />
            </PageWrapper>
          }
        />
        <Route
          path="/currentProfile"
          element={
            <PageWrapper>
              <ViewCurrentProfile />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <NotFound />
            </PageWrapper>
          }
        />

        {/* ✅ الداشبورد */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="faqs" element={<FAQsPage />} />
          <Route path="latestUsers" element={<LatestFiveUsers />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
