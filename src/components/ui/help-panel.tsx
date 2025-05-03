
import React, { useState } from "react";
import { Button } from "./button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { HelpCircle, ChevronLeft, ChevronRight, X } from "lucide-react";

interface HelpItem {
  title: string;
  content: React.ReactNode;
}

interface HelpPanelProps {
  title: string;
  description?: string;
  items: HelpItem[];
  open?: boolean;
  onClose?: () => void;
  position?: "right" | "left";
}

export function HelpPanel({
  title,
  description,
  items,
  open = false,
  onClose,
  position = "right"
}: HelpPanelProps) {
  const [isOpen, setIsOpen] = useState(open);
  
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (isOpen && onClose) {
      onClose();
    }
  };
  
  return (
    <div className={`relative ${position === "right" ? "ml-auto" : "mr-auto"}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleToggle}
        className={`absolute top-0 ${position === "right" ? "-left-10" : "-right-10"} p-1 h-8 w-8 rounded-full bg-primary/10`}
      >
        {isOpen ? (
          position === "right" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />
        ) : (
          <HelpCircle className="h-4 w-4" />
        )}
      </Button>
      
      <div 
        className={`
          fixed top-0 ${position === "right" ? "right-0" : "left-0"} h-full w-80 bg-background border-l border-border shadow-xl z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : position === "right" ? "translate-x-full" : "-translate-x-full"}
        `}
      >
        <Card className="h-full border-0 rounded-none flex flex-col">
          <CardHeader className="flex-shrink-0 border-b">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg">{title}</CardTitle>
              <Button variant="ghost" size="sm" onClick={handleToggle} className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
          
          <CardContent className="flex-grow overflow-auto pt-4">
            <Accordion type="single" collapsible className="w-full">
              {items.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-sm">{item.title}</AccordionTrigger>
                  <AccordionContent>
                    <div className="text-sm text-muted-foreground pt-2 pb-4">
                      {item.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
          
          <CardFooter className="flex-shrink-0 border-t pt-3 pb-3">
            <p className="text-xs text-muted-foreground text-center w-full">
              يمكنك إغلاق هذا الدليل عن طريق النقر على زر الإغلاق أعلاه
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
