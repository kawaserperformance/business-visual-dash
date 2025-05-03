
import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface QuickAccessCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
}

export function QuickAccessCard({ icon: Icon, title, description, link }: QuickAccessCardProps) {
  return (
    <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/50">
      <CardHeader className="pb-2">
        <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
        <Button variant="link" className="p-0" asChild>
          <Link to={link}>
            <span>فتح الأداة</span>
            <ArrowRight className="h-4 w-4 mr-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
