'use client';

import { useFormState } from 'react-dom';
import { handleQuestion, type SearchState } from '@/actions/rag';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2, Wand2 } from 'lucide-react';
import { AnswerCard } from './AnswerCard';
import { RelatedQueries } from './RelatedQueries';
import { useEffect, useRef, useState } from 'react';
import { useFormStatus } from "react-dom";

const initialState: SearchState = {
  answer: undefined,
  relatedQueries: undefined,
  errors: undefined,
  message: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="absolute right-1 top-1/2 -translate-y-1/2 h-[calc(100%-0.5rem)] rounded-full aspect-square p-2">
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Search className="h-5 w-5" />
      )}
      <span className="sr-only">Search</span>
    </Button>
  );
}

export function SearchClient() {
  const [state, formAction] = useFormState(handleQuestion, initialState);
  const [displayState, setDisplayState] = useState(initialState);
  const [isPending, setIsPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // A trick to get pending status from useFormState
    if (formRef.current?.matches(':has(button:disabled)')) {
        setIsPending(true);
    } else {
        setIsPending(false);
        setDisplayState(state);
        if(state.answer || state.message) {
            formRef.current?.reset();
        }
    }
  }, [state]);

  const handleQueryClick = (query: string) => {
    if (formRef.current) {
        const queryInput = formRef.current.elements.namedItem('query') as HTMLInputElement;
        if (queryInput) {
            queryInput.value = query;
            formRef.current.requestSubmit();
        }
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
            Ask a Question
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Get intelligent answers from your knowledge base. Powered by Gemini 2.5 Pro and Firebase.
          </p>
        </div>

        <form ref={formRef} action={formAction} className="relative mb-8">
          <Input
            id="query"
            name="query"
            type="search"
            placeholder="e.g., How do I reset my password?"
            className="w-full text-lg p-4 h-16 pr-20 rounded-full shadow-lg font-headline bg-card"
            required
          />
          <SubmitButton />
        </form>
        {displayState.errors?.query && (
          <p className="text-center text-sm text-destructive -mt-4 mb-4">{displayState.errors.query[0]}</p>
        )}
        
        {isPending && (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="mt-2 text-muted-foreground">Searching for answers...</p>
          </div>
        )}

        {!isPending && displayState.message && (
          <div className="text-center py-8 text-destructive">
            <p>{displayState.message}</p>
          </div>
        )}
        
        {!isPending && displayState.answer && (
          <div className="space-y-12">
            <AnswerCard answer={displayState.answer} />
            {displayState.relatedQueries && displayState.relatedQueries.length > 0 && (
              <RelatedQueries
                queries={displayState.relatedQueries}
                onQueryClick={handleQueryClick}
                disabled={isPending}
              />
            )}
          </div>
        )}

        {!isPending && !displayState.answer && !displayState.message && (
             <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg mt-8">
                <Wand2 className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-foreground">Your results will appear here</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    Start by asking a question about your documents.
                </p>
             </div>
        )}
      </div>
    </div>
  );
}
