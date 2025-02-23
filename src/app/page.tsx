import DrugSearch from "@/components/DrugSearch";
import ErrorBoundary from "@/components/ErrorBoundary";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <header className="mb-12 flex flex-col items-center">
          <h1 className="text-4xl font-bold text-foreground text-center mb-8">
            Drug Information Search
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-center">
            Search for detailed information about prescription and over-the-counter medications,
            including generic names, brand names, and important safety warnings.
          </p>
        </header>

        {/* Main Content */}
        <main>
          <ErrorBoundary>
            <DrugSearch />
          </ErrorBoundary>
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>Data provided by FDA.gov through OpenFDA API</p>
          <p className="mt-2">
            For medical emergencies, please contact your healthcare provider or call 911
          </p>
        </footer>
      </div>
    </div>
  );
}
