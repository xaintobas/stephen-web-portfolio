import { useEffect, useState } from "react";
import { Layout } from "./components/Layout.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { PortfolioPage } from "./pages/PortfolioPage.jsx";
import { ProjectDetailPage } from "./pages/ProjectDetailPage.jsx";
import { ServicesPage } from "./pages/ServicesPage.jsx";
import { StartProjectPage } from "./pages/StartProjectPage.jsx";

function parsePathToRoute(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/home") return { page: "home" };
  if (clean === "/about" || clean === "/about-me") return { page: "about" };
  if (clean === "/portfolio") return { page: "portfolio" };
  if (clean.startsWith("/portfolio/")) {
    const slug = clean.replace("/portfolio/", "");
    if (slug) return { page: "project", slug };
  }
  if (clean === "/services") return { page: "services" };
  if (clean === "/contact") return { page: "contact" };
  if (clean === "/start-project" || clean === "/start-a-project") {
    return { page: "start-project" };
  }
  return { page: "home" };
}

function routeToPath(route) {
  switch (route.page) {
    case "home":
      return "/";
    case "about":
      return "/about";
    case "portfolio":
      return "/portfolio";
    case "project":
      return `/portfolio/${route.slug}`;
    case "services":
      return "/services";
    case "contact":
      return "/contact";
    case "start-project":
      return "/start-project";
    default:
      return "/";
  }
}

export default function App() {
  const [route, setRoute] = useState(() =>
    parsePathToRoute(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathToRoute(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Layout currentRoute={route} onNavigate={navigate}>
      {route.page === "home" && <HomePage onNavigate={navigate} />}
      {route.page === "about" && <AboutPage onNavigate={navigate} />}
      {route.page === "portfolio" && <PortfolioPage onNavigate={navigate} />}
      {route.page === "project" && (
        <ProjectDetailPage slug={route.slug} onNavigate={navigate} />
      )}
      {route.page === "services" && <ServicesPage onNavigate={navigate} />}
      {route.page === "contact" && <ContactPage onNavigate={navigate} />}
      {route.page === "start-project" && (
        <StartProjectPage presetType={route.presetType} />
      )}
    </Layout>
  );
}
