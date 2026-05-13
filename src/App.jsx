import { useEffect, useMemo, useState } from "react";
import AnimalProfile from "./components/AnimalProfile";
import Cameras from "./components/Cameras";
import Explore from "./components/Explore";
import FarmDashboard from "./components/FarmDashboard";
import Home from "./components/Home";
import Layout from "./components/Layout";
import Marketplace from "./components/Marketplace";
import UserProfile from "./components/UserProfile";
import Visits from "./components/Visits";
import { assets, farmAssets } from "./data/mockData";

export default function App() {
  const [activeView, setActiveView] = useState("home");
  const [selectedAsset, setSelectedAsset] = useState(assets[0]);
  const [selectedFarmAsset, setSelectedFarmAsset] = useState(farmAssets[0]);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handleInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    window.addEventListener("beforeinstallprompt", handleInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleInstall);
  }, []);

  const view = useMemo(() => {
    const openProfile = (asset) => {
      setSelectedFarmAsset(asset);
      setActiveView("profile");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    switch (activeView) {
      case "explore":
        return <Explore selectedAsset={selectedAsset} onSelectAsset={setSelectedAsset} />;
      case "farm":
        return <FarmDashboard onOpenProfile={openProfile} />;
      case "cameras":
        return <Cameras />;
      case "market":
        return <Marketplace />;
      case "visits":
        return <Visits />;
      case "profile":
        return <AnimalProfile asset={selectedFarmAsset} />;
      case "home":
      default:
        return <Home onNavigate={setActiveView} onSelectAsset={setSelectedAsset} />;
    }
  }, [activeView, selectedAsset, selectedFarmAsset]);

  const navigate = (viewId) => {
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const installApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <Layout activeView={activeView} onNavigate={navigate} installReady={Boolean(installPrompt)} onInstall={installApp}>
      {view}
    </Layout>
  );
}
