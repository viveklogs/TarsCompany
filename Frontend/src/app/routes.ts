import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import CloudModernization from "./pages/technologies/CloudModernization";
import DataAndAI from "./pages/technologies/DataAndAI";
import CyberSecurity from "./pages/technologies/CyberSecurity";
import InfrastructureOps from "./pages/managed-it/InfrastructureOps";
import ApplicationServices from "./pages/managed-it/ApplicationServices";
import SupportServices from "./pages/managed-it/SupportServices";
import TalentStrategy from "./pages/workforce/TalentStrategy";
import LearningDevelopment from "./pages/workforce/LearningDevelopment";
import DigitalWorkplace from "./pages/workforce/DigitalWorkplace";
import Banking from "./pages/industries/Banking";
import Health from "./pages/industries/Health";
import Retail from "./pages/industries/Retail";
import StrategyConsulting from "./pages/divisions/StrategyConsulting";
import Technology from "./pages/divisions/Technology";
import Operations from "./pages/divisions/Operations";
import AboutUs from "./pages/company/AboutUs";
import Careers from "./pages/company/Careers";
import Contact from "./pages/company/Contact";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      // Technologies
      { path: "technologies/cloud-modernization", Component: CloudModernization },
      { path: "technologies/data-ai", Component: DataAndAI },
      { path: "technologies/cyber-security", Component: CyberSecurity },
      // Managed IT Services
      { path: "managed-it/infrastructure-ops", Component: InfrastructureOps },
      { path: "managed-it/application-services", Component: ApplicationServices },
      { path: "managed-it/support-services", Component: SupportServices },
      // Workforce Solutions
      { path: "workforce/talent-strategy", Component: TalentStrategy },
      { path: "workforce/learning-development", Component: LearningDevelopment },
      { path: "workforce/digital-workplace", Component: DigitalWorkplace },
      // Industries
      { path: "industries/banking", Component: Banking },
      { path: "industries/health", Component: Health },
      { path: "industries/retail", Component: Retail },
      // Divisions
      { path: "divisions/strategy-consulting", Component: StrategyConsulting },
      { path: "divisions/technology", Component: Technology },
      { path: "divisions/operations", Component: Operations },
      // Company
      { path: "company/about-us", Component: AboutUs },
      { path: "company/careers", Component: Careers },
      { path: "company/contact", Component: Contact },
      // 404
      { path: "*", Component: NotFound },
    ],
  },
]);
