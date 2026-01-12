import { Button } from "@/components/ui/button";
import { Lightbulb, ArrowRight } from "lucide-react";

type RelatedQueriesProps = {
  queries: string[];
  onQueryClick: (query: string) => void;
  disabled: boolean;
};

export function RelatedQueries({ queries, onQueryClick, disabled }: RelatedQueriesProps) {
  return (
    <div className="animate-in fade-in-0 slide-in-from-top-8 duration-500 delay-200">
      <h3 className="flex items-center gap-2 font-headline text-lg mb-4">
        <Lightbulb className="h-5 w-5 text-accent" />
        Related Questions
      </h3>
      <div className="flex flex-col gap-3">
        {queries.map((query, index) => (
          <Button
            key={index}
            variant="ghost"
            className="justify-between text-left h-auto p-3 group border border-transparent hover:border-border hover:bg-card/90"
            onClick={() => onQueryClick(query)}
            disabled={disabled}
            aria-disabled={disabled}
          >
            <span className="text-muted-foreground group-hover:text-foreground transition-colors">{query}</span>
            <ArrowRight className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity ml-4 shrink-0" />
          </Button>
        ))}
      </div>
    </div>
  );
}
