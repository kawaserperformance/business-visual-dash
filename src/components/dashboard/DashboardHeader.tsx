
import React from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { DashboardSidebar } from "./DashboardSidebar";
import UserProfileButton from "../auth/UserProfileButton";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center px-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="outline" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">فتح القائمة</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <DashboardSidebar className="px-2" />
          </SheetContent>
        </Sheet>
        <div className="ml-auto flex items-center space-x-2 space-x-reverse">
          <UserProfileButton />
        </div>
      </div>
    </header>
  );
}
