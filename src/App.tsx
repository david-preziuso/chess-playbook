import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header.tsx";
import { FiltersProvider } from "./context/FiltersContext.tsx";
import { LibraryPage } from "./pages/LibraryPage.tsx";
import { OpeningPage } from "./pages/OpeningPage.tsx";
import { RepertoirePage } from "./pages/RepertoirePage.tsx";
import { openings } from "./data/openings.ts";
import { readRepertoire } from "./lib/storage.ts";

/**
 * The landing page: My Repertoire once it has an opening, otherwise the
 * Library. Query strings go to the Library, so old `/?view=sheet` links still
 * open the Sheet view.
 */
function Home() {
  const { search } = useLocation();
  const repertoire = readRepertoire(openings.map((opening) => opening.id));
  const pathname = repertoire.length > 0 && !search ? "/repertoire" : "/library";
  return <Navigate to={{ pathname, search }} replace />;
}

function Missing() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-serif text-4xl text-ink">That page isn’t on the board.</h1>
      <p className="mt-3 text-muted">The library is the place to start.</p>
      <Link
        to="/library"
        className="mt-6 inline-flex rounded-full bg-brass px-4 py-2 text-sm font-medium text-on-brass"
      >
        Back to the library
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <FiltersProvider>
        <div className="min-h-svh text-ink">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-panel focus:px-3 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/repertoire" element={<RepertoirePage />} />
              <Route path="/opening/:id" element={<OpeningPage />} />
              {/* The cheat sheet is now the Library's Sheet view; keep old links working. */}
              <Route path="/cheatsheet" element={<Navigate to="/library?view=sheet" replace />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          </main>
        </div>
      </FiltersProvider>
    </BrowserRouter>
  );
}
