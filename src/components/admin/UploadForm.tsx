'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { handleUpload, type UploadState } from '@/actions/rag';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UploadCloud, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState: UploadState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload and Process
        </>
      )}
    </Button>
  );
}

export function UploadForm() {
  const [state, formAction] = useActionState(handleUpload, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success",
          description: state.message,
        });
        formRef.current?.reset();
      } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Textarea
          id="text"
          name="text"
          placeholder="Paste your document content here..."
          className="min-h-[250px] font-code bg-input/50"
          required
        />
        {state.errors?.text && (
          <p className="text-sm text-destructive">{state.errors.text[0]}</p>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
