import React from "react";
import { useNav } from "../context/RouteContext";
import { HomePage } from "./HomePage";
import { AboutPage } from "./AboutPage";
import { FindBloodPage } from "./FindBloodPage";
import { DonorPage } from "./DonorPage";
import { RequestsPage } from "./RequestsPage";
import { CampsPage } from "./CampsPage";
import { FaqPage } from "./FaqPage";
import { ContactPage } from "./ContactPage";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { DashboardPage } from "./DashboardPage";

export function PageRouter() {
  const { route } = useNav();
  switch (route) {
    case "home": return <HomePage />;
    case "about": return <AboutPage />;
    case "find-blood": return <FindBloodPage />;
    case "donor": return <DonorPage />;
    case "requests": return <RequestsPage />;
    case "camps": return <CampsPage />;
    case "faq": return <FaqPage />;
    case "contact": return <ContactPage />;
    case "login": return <LoginPage />;
    case "register": return <RegisterPage />;
    case "dashboard": return <DashboardPage />;
    default: return <HomePage />;
  }
}
