"use client"
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const ModeToggle = () => {
  const { setTheme, resolvedTheme } = useTheme();

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    document.body.className = newTheme;
  };

  const isDarkTheme = resolvedTheme === "dark";

  return (
    <div>
      {isDarkTheme ? (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleThemeChange("light")}
        >
          <Moon className="h-[1.2rem] w-[1.2rem]" />
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleThemeChange("dark")}
        >
          <Sun className="h-[1.2rem] w-[1.2rem]" />
        </Button>
      )}
    </div>
  );
};

export default ModeToggle;
