import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/site/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Solutions from "./pages/Solutions";
import SolutionDetail from "./pages/SolutionDetail";
import EngineeringScenarios from "./pages/EngineeringScenarios";
import ScenarioDetail from "./pages/ScenarioDetail";
import Industries from "./pages/Industries";
import EngineeringApproach from "./pages/EngineeringApproach";
import EngagementModels from "./pages/EngagementModels";
import Insights from "./pages/Insights";
import InsightArticle from "./pages/InsightArticle";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/** Router-agnostic page tree, shared by the browser app and the prerenderer. */
export const AppRoutes = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/solutions/:slug" element={<SolutionDetail />} />
      <Route path="/engineering-scenarios" element={<EngineeringScenarios />} />
      <Route path="/engineering-scenarios/:slug" element={<ScenarioDetail />} />
      <Route path="/industries" element={<Industries />} />
      {/* The former case studies section is retired; old links continue to Challenges. */}
      <Route path="/case-studies" element={<Navigate to="/engineering-scenarios" replace />} />
      <Route path="/case-studies/*" element={<Navigate to="/engineering-scenarios" replace />} />
      <Route path="/engineering-approach" element={<EngineeringApproach />} />
      <Route path="/engagement-models" element={<EngagementModels />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:slug" element={<InsightArticle />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      {/* The public team page is retired; old links continue to the About page. */}
      <Route path="/team" element={<Navigate to="/about" replace />} />
      <Route path="/team/*" element={<Navigate to="/about" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Layout>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
