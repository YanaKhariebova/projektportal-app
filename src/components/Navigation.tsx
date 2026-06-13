import { Link } from "@tanstack/react-router";

export function Navigation() {
  return (
    <nav className="flex justify-center gap-6 bg-orange-800 p-4">
      <Link className="text-2xl font-bold text-white hover:text-orange-200" to="/">
        Start
      </Link>

      <Link
        className="text-2xl font-bold text-white hover:text-orange-200"
        to="/projekte"
      >
        Projekte
      </Link>

      <Link className="text-2xl font-bold text-white hover:text-orange-200" to="/team">
        Team
      </Link>

      <Link className="text-2xl font-bold text-white hover:text-orange-200" to="/hilfe">
        Hilfe
      </Link>
    </nav>
  );
}
