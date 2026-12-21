export function Footer() {
  return (
    <footer className="text-muted-foreground flex h-12 items-center justify-between border-t px-4 text-xs">
      <span>© {new Date().getFullYear()} POS System</span>
      <span>v0.0.0</span>
    </footer>
  );
}
