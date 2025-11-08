import * as React from "react";
import { BookOpen } from 'lucide-react';
import { Badge } from './badge';
import { cn } from "./utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground rounded-xl border shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "p-6 flex items-start justify-between gap-4",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <h4
      data-slot="card-title"
      className={cn("font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "flex-shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 [&:last-child]:pb-6", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 pb-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

interface ClassCardProps {
  title: string;
  code: string;
  department: string;
  rating: number;
  reviewCount: number;
}

function ClassCard({ title, code, department, rating, reviewCount }: ClassCardProps) {
  return (
    <Card className="cursor-pointer">
      <CardHeader>
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg text-blue-600 mb-2">
              {code} - {title}
            </CardTitle>
            <Badge variant="secondary">{department}</Badge>
          </div>
        </div>
        <CardAction>
          <div className="text-right">
            <div className="text-4xl font-bold text-blue-600 leading-none">
              {rating.toFixed(1)}
            </div>
            <p className="text-xs text-gray-500 mt-1">{reviewCount} reviews</p>
          </div>
        </CardAction>
      </CardHeader>
    </Card>
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  ClassCard,
};