import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/projekte/neues/projekt")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    navigate({ to: "/projekte" });
  }

  return (
    <section className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-orange-700">Neues Projekt</h2>
      <p className="mt-2 text-gray-800">
        Hier kannst du ein neues Projekt anlegen.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-2 font-bold text-gray-900">
          Projektname
          <input
            type="text"
            className="rounded-lg border border-orange-200 px-4 py-2 font-normal"
            placeholder="Zum Beispiel: Website Relaunch"
          />
        </label>

        <label className="flex flex-col gap-2 font-bold text-gray-900">
          Kurzbeschreibung
          <textarea
            className="rounded-lg border border-orange-200 px-4 py-2 font-normal"
            placeholder="Kurze Beschreibung des Projekts"
          />
        </label>

        <button
          type="submit"
          className="self-start rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800"
        >
          Projekt anlegen
        </button>
      </form>
    </section>
  );
}
