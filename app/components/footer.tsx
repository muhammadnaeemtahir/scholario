export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="container-page flex flex-col gap-4 py-10 text-sm sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-mono text-base font-medium tracking-tight text-ink">
          {"<^^/>"}
        </p>

        <div className="space-y-1 text-muted sm:text-right">
          <p>No rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS, and Flowbite React.</p>
        </div>
      </div>
    </footer>
  );
}
