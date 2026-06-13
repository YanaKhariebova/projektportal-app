import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto mt-8 max-w-4xl px-6">
      <h1 className="mb-8 text-center text-5xl font-bold text-orange-800">
        Willkommen im Projektportal
      </h1>

      <section className="mb-6 rounded-lg bg-white p-6 shadow flex flex-col items-start gap-4">
        <h2 className="mb-2 text-2xl font-bold text-orange-700">
          Projekte verwalten
        </h2>
        <p className="text-gray-800">
          Hier findest du eine Übersicht über aktuelle Projekte und geplante
          Aufgaben.
        </p>
        <button
          onClick={() => navigate({ to: "/projekte" })}
          className="rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800"
        >
          Zu den Projekten
        </button>
      </section>

      <section className="mb-6 rounded-lg bg-white p-6 shadow flex flex-col items-start gap-4">
        <h2 className="mb-2 text-2xl font-bold text-orange-700">
          Team im Blick
        </h2>
        <p className="text-gray-800">
          Im Team-Bereich siehst du, wer am Projekt beteiligt ist.
        </p>

        <button
          onClick={() => navigate({ to: "/team" })}
          className="rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800"
        >
          Zum Team wechseln
        </button>
      </section>

      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-2 text-2xl font-bold text-orange-700">
          Hilfe und Support
        </h2>
        <p className="text-gray-800">
          Auf der Hilfe-Seite findest du Unterstützung zur Navigation in der
          App.
        </p>
        <button
          onClick={() => navigate({ to: "/hilfe" })}
          className="mt-4 rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800"
        >
          Zur Hilfe-Seite
        </button>
      </section>
    </main>
  );
}
