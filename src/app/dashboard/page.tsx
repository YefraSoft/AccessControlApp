"use client";
import { useContext, useEffect } from "react";
import { AuthContext } from "@/src/components/providers/AuthProvider";
import { ViewContext } from "@/src/components/providers/ViewProvider";
import { getViewsByRole } from "@/src/libs/viewConfig";
import Aside from "@/src/components/Aside";
import { AccessView  } from "@/src/components/views/AccessView";
import { PaymentsView } from "@/src/components/views/PaymentsView";
import { EmployeesView } from "@/src/components/views/EmployeesView";
import RegisterView from "@/src/components/views/RegisterView";

export default function Dashboard() {
  const contextAuth = useContext(AuthContext);
  const contextView = useContext(ViewContext);

  if (!contextAuth || !contextView) {
    throw new Error("Contextos necesarios no disponibles");
  }

  const { user } = contextAuth;
  const { setViews, setActiveView, views, activeView } = contextView;

  console.log(user)

  useEffect(() => {
    const roleViews = getViewsByRole(user.role);
    setViews(roleViews);
    if (roleViews.length > 0 && !roleViews.find((v) => v.id === activeView)) {
      setActiveView(roleViews[0].id);
    }
  },[user.role]);

  const renderView = () => {
    switch (activeView) {
      case "access":
        return <AccessView />;
      case "companies":
        return <PaymentsView />;
      case "employees":
        return <EmployeesView />;
      case "register":
        return <RegisterView />;
      default:
        return <> 404: NOT FOUND</>;
    }
  };

  return (
    <>
      <Aside views={views} />
      <section className="w-4/5 overflow-auto">
        {renderView()}
      </section>
    </>
  );
}
