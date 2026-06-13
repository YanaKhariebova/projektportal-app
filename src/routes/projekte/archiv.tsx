import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projekte/archiv")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-orange-700">Archiv</h2>
      <p className="mt-2 text-gray-800">
        Hier siehst du alle archivierten Projekte.
      </p>
    </section>
  );
}
