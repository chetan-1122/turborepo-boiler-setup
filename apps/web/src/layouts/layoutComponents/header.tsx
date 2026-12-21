import { useLocation } from "react-router";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@repo/ui/components/button";

import { useTheme } from "@/layouts/theme-provider";
import { navItems } from "@/layouts/config/navigation";

type HeaderProps = {
  onMenuClick: () => void;
};

export function Header({ onMenuClick }: HeaderProps) {
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const title =
    navItems.find((item) =>
      item.path === "/" ? pathname === "/" : pathname.startsWith(item.path),
    )?.title ?? "Not Found";

  return (
    <header className="bg-background sticky top-0 z-30 flex h-14 items-center gap-3 border-b px-4">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuClick}
      >
        <Menu />
      </Button>
      <h1 className="text-base font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? <Sun /> : <Moon />}
        </Button>
      </div>
    </header>
  );
}
