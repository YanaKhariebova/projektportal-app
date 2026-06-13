import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/hilfe")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto mt-8 flex max-w-4xl flex-col gap-6 px-6">
      <h1 className="mb-8 text-center text-5xl font-bold text-orange-800">
        Hilfe
      </h1>
      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-2 text-2xl font-bold text-orange-700">
          Hilfe und Support
        </h2>
        <p className="text-gray-800">
          Auf der Hilfe-Seite findest du Unterstützung zur Navigation in der
          App.
        </p>
      </section>
      <button
        onClick={() => navigate({ to: "/" })}
        className="self-start rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800"
      >
        Zur Startseite
      </button>
    </main>
  );
}
