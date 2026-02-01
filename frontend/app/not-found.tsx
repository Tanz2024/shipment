export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center bg-clay px-6">
      <div className="max-w-lg text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-forest-600">Cactus Logistics</p>
        <h1 className="font-heading text-4xl text-forest-900">Page not found</h1>
        <p className="text-base text-steel/80">
          We could not locate that route. Try the home page or tracking search.
        </p>
      </div>
    </main>
  );
}
