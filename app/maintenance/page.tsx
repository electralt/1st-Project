export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-lg rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm dark:border-amber-900/50 dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold tracking-tight">
          Scheduled Maintenance
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          We&apos;ll be right back. We are currently undergoing scheduled
          maintenance.
        </p>
      </div>
    </main>
  );
}
