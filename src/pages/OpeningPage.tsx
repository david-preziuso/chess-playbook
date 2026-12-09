import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { OpeningDetail } from "../components/OpeningDetail.tsx";
import { Sidebar } from "../components/Sidebar.tsx";
import { getOpening } from "../data/openings.ts";

export function OpeningPage() {
  const { id } = useParams();
  const opening = id ? getOpening(id) : undefined;
  const [listOpen, setListOpen] = useState(false);

  if (!opening) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <h1 className="font-serif text-4xl text-ink">This opening isn’t on the sheet.</h1>
        <p className="mt-3 text-muted">The link may be out of date. The library has the lines that are.</p>
        <Link
          to="/library"
          className="mt-6 inline-flex rounded-full bg-brass px-4 py-2 text-sm font-medium text-on-brass"
        >
          Back to the library
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setListOpen((open) => !open)}
          aria-expanded={listOpen}
          className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm font-medium text-ink"
        >
          {listOpen ? "Hide openings" : "Browse openings"}
        </button>
        {listOpen ? (
          <div className="mt-3 rounded-2xl border border-line bg-panel p-3">
            <Sidebar activeId={opening.id} onNavigate={() => setListOpen(false)} />
          </div>
        ) : null}
      </div>
      <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-auto pr-1 lg:block">
        <Sidebar activeId={opening.id} />
      </aside>
      <OpeningDetail opening={opening} />
    </div>
  );
}
