import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/team/mitglieder")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-orange-700">Mitglieder</h2>
      <p className="mt-2 text-gray-800">Hier findest du alle Teammitglieder.</p>
    </section>
  );
}
