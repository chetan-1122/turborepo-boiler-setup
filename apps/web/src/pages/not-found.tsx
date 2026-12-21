import { Link } from "react-router";
import { Button } from "@repo/ui/components/button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center">
      <h2 className="text-2xl font-semibold">404</h2>
      <p className="text-muted-foreground text-sm">Page not found.</p>
      <Button render={<Link to="/" />}>Back to Dashboard</Button>
    </div>
  );
}
