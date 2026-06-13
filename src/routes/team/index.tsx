import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/team/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-orange-700">Team Übersicht</h2>
      <p className="mt-2 text-gray-800">
        Hier findest du eine kurze Übersicht über das Team.
      </p>
    </section>
  );
}
