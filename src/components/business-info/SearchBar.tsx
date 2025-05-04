
import React from 'react';
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

export const SearchBar = ({ searchTerm, setSearchTerm }: SearchBarProps) => {
  return (
    <div className="mb-4 relative">
      <Search className="absolute top-3 right-3 h-4 w-4 text-muted-foreground" />
      <Input
        placeholder="ابحث في بيانات النشاط..."
        className="pl-10 pr-3 w-full sm:w-1/2 lg:w-1/3 text-right"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};
