import { Link, createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="mx-auto mt-8 flex max-w-4xl flex-col gap-6 px-6">
      <h1 className="text-center text-5xl font-bold text-orange-800">Team</h1>

      <nav className="flex justify-center gap-6">
        <Link
          className="font-bold text-orange-700 hover:text-orange-900"
          to="/team/rollen"
        >
          Rollen
        </Link>
        <Link
          className="font-bold text-orange-700 hover:text-orange-900"
          to="/team/mitglieder"
        >
          Mitglieder
        </Link>
      </nav>

      <Outlet />
    </section>
  );
}
