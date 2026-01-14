import { Moon, Sun } from "lucide-react";
import { Button } from "./button";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [darkmode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkmode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkmode]);

  return (
    <Button variant="outline" onClick={() => setDarkMode(!darkmode)}>
      {darkmode ? (
        <Sun
          className="
            w-4 h-4"
        />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </Button>
  );
}
