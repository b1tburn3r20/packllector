"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { navbarItems } from "@/app/lib/navbar-items";
interface SideNavbarProps {
  isExpanded: boolean;
  setIsExpanded: (value: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean) => void;
}

export function SideNavbar({
  isExpanded,
  setIsExpanded,
  isMobileOpen,
  setIsMobileOpen
}: SideNavbarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside
        className={`hidden md:flex flex-col border-r bg-background transition-all duration-300 ${isExpanded ? "w-64" : "w-16"
          }`}
      >

        <div className="border-b p-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex w-full items-center justify-center rounded-lg p-2 hover:bg-accent"
          >
            {isExpanded ? (
              <ChevronLeft className="h-5 w-5 shrink-0" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0" />
            )}
          </button>
        </div>
        <div className="flex-1 py-4">
          <nav className="flex flex-col gap-2 px-2">
            {navbarItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                >
                  <Icon className="shrink-0 h-5 w-5" />
                  {isExpanded && (
                    <span className="truncate font-medium">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

      </aside>
      {isMobileOpen && (
        <div className="fixed inset-0 top-14 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <nav className="fixed left-0 right-0 top-14 border-b bg-background p-4">
            <div className="flex flex-col gap-2">
              {navbarItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                  >
                    <Icon className="shrink-0 h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
