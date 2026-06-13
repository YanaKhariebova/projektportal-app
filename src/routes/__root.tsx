import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <div className="flex min-h-screen flex-col bg-orange-50">
        <Header />
        <Navigation />

        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </React.Fragment>
  );
}
