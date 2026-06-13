import { Link, Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projekte")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="mx-auto mt-8 flex max-w-4xl flex-col gap-6 px-6">
      <h1 className="text-center text-5xl font-bold text-orange-800">
        Projekte
      </h1>

      <p className="text-center text-gray-800">
        Hier verwaltest du alle Projekte.
      </p>

      <nav className="flex justify-center gap-6">
        <Link
          className="font-bold text-orange-700 hover:text-orange-900"
          to="/projekte"
        >
          Übersicht
        </Link>
        <Link
          className="font-bold text-orange-700 hover:text-orange-900"
          to="/projekte/archiv"
        >
          Archiv
        </Link>
        <Link
          className="font-bold text-orange-700 hover:text-orange-900"
          to="/projekte/neues/projekt"
        >
          Neues Projekt
        </Link>
      </nav>

      <Outlet />
    </section>
  );
}
