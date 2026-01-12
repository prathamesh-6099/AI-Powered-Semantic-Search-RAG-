import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

type AnswerCardProps = {
  answer: string;
};

export function AnswerCard({ answer }: AnswerCardProps) {
  return (
    <div className="animate-in fade-in-0 slide-in-from-top-4 duration-500">
        <Card className="shadow-2xl border-primary/20 bg-card/80 backdrop-blur-sm">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <Sparkles className="h-6 w-6 text-primary" />
            AI Generated Answer
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4 text-card-foreground/90 leading-relaxed">
                {answer.split('\n').map((paragraph, index) => (
                    paragraph.trim() && <p key={index}>{paragraph}</p>
                ))}
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
