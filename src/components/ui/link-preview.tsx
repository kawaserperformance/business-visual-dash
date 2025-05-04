
import React, { useState } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LinkPreviewProps {
  url: string;
  children: React.ReactNode;
  className?: string;
}

export const LinkPreview: React.FC<LinkPreviewProps> = ({ 
  url, 
  children, 
  className 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  
  // Function to safely format URLs
  const formatUrl = (url: string): string => {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `https://${url}`;
    }
    return url;
  };
  
  // Extract domain from URL
  const getDomain = (url: string): string => {
    try {
      return new URL(formatUrl(url)).hostname;
    } catch {
      return url;
    }
  };

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <span className={cn("cursor-pointer", className)}>
          {children}
        </span>
      </HoverCardTrigger>
      <HoverCardContent 
        className="w-80 bg-white dark:bg-card border border-border shadow-lg"
        align="start"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <img 
              src={`https://www.google.com/s2/favicons?domain=${getDomain(url)}&sz=32`} 
              alt="Website Icon" 
              className="w-4 h-4"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <h4 className="font-medium">{getDomain(url)}</h4>
          </div>
          
          <a
            href={formatUrl(url)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline text-sm hover:text-primary/80 transition-colors"
          >
            فتح الموقع
          </a>
          
          <div className="mt-2 pt-2 border-t border-border text-xs text-muted-foreground">
            انقر للزيارة، سيتم فتح الموقع في نافذة جديدة
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
