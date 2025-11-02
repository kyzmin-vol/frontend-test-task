import { Outlet, useLocation } from "react-router-dom";
import Stepper from "../components/Stepper";
import LanguageSwitch from "./LanguageSwitch";
import { useTranslation } from "react-i18next";

export default function Layout() {
  const { t } = useTranslation();
  const location = useLocation();
  const stepsPaths = ["/", "/step-2", "/step-3"];
  const current = Math.max(1, stepsPaths.indexOf(location.pathname) + 1);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 main">
      <header className="max-w-3xl mx-auto p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("appTitle")}</h1>
        <LanguageSwitch />
      </header>

      <main className="max-w-3xl mx-auto p-4">
        <Stepper
          current={current}
          steps={[t("step1"), t("step2"), t("step3")]}
        />
        <div className="mt-6 bg-white rounded-xl shadow p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}