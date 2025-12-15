"use client";

import { Menu, Search, X } from "lucide-react";
import { Input } from "../ui/input";

interface TopNavbarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean) => void;
}

export function TopNavbar({ isMobileOpen, setIsMobileOpen }: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex h-14 items-center px-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 hover:bg-accent rounded-lg"
          >
            {isMobileOpen ? (
              <X className="h-6 w-6 shrink-0" />
            ) : (
              <Menu className="h-6 w-6 shrink-0" />
            )}
          </button>
          <h1 className="text-xl font-bold">Pokellector</h1>
        </div>
        <div className="ml-auto">
          <div className="relative">
            <div className="absolute left-2 top-1.5">
              <Search className="text-muted-foreground" />
            </div>
            <Input className="pl-10" placeholder="Search packs..." />
          </div>
        </div>
      </div>
    </header>
  );
}
