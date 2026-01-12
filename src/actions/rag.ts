'use server';

import { z } from 'zod';
import { answerQuestionsFromContext } from '@/ai/flows/answer-questions-from-context';
import { suggestRelatedQueries } from '@/ai/flows/suggest-related-queries';
import { embedText } from '@/ai/flows/embed-text-flow';
import { saveDocument, queryFirestore } from '@/services/firestore';
import { revalidatePath } from 'next/cache';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Admin Upload Action
const uploadSchema = z.object({
  text: z.string().min(10, { message: 'Text must be at least 10 characters long.' }),
});

export type UploadState = {
  message?: string;
  errors?: {
    text?: string[];
  };
  success?: boolean;
};

// Helper to initialize a transient Firebase instance for server-side operations
function getDb() {
    if (getApps().length > 0) {
        return getFirestore(getApp());
    }
    const app = initializeApp(firebaseConfig, `transient-${Date.now()}`);
    return getFirestore(app);
}

export async function handleUpload(prevState: UploadState, formData: FormData): Promise<UploadState> {
  const validatedFields = uploadSchema.safeParse({
    text: formData.get('text'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Upload failed. Please check the errors.',
      success: false,
    };
  }
  
  const { text } = validatedFields.data;

  try {
    // Simple chunking by paragraph
    const chunks = text.split(/\n\s*\n/).filter(chunk => chunk.trim().length > 10);

    if (chunks.length === 0) {
        return {
            message: 'No valid text chunks found to process. Ensure your document has paragraphs separated by a blank line.',
            success: false,
        }
    }
    
    // Server-side Firebase initialization for this action
    const db = getDb();

    for (const chunk of chunks) {
      const embedding = await embedText({ text: chunk });
      await saveDocument(db, { text: chunk, embedding });
    }
    
    revalidatePath('/');
    return { message: `Successfully uploaded and processed ${chunks.length} text chunks.`, success: true };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred during upload.';
    return { message: errorMessage, success: false };
  }
}

// Search Action
const searchSchema = z.object({
  query: z.string().min(3, { message: 'Query must be at least 3 characters long.' }),
});

export type SearchState = {
  answer?: string;
  relatedQueries?: string[];
  errors?: {
    query?: string[];
  };
  message?: string;
};

export async function handleQuestion(prevState: SearchState, formData: FormData): Promise<SearchState> {
    const validatedFields = searchSchema.safeParse({
        query: formData.get('query'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Invalid query.',
        };
    }

    const { query } = validatedFields.data;

    try {
        const db = getDb();
        const context = await queryFirestore(db, query);

        const [answerResult, relatedQueriesResult] = await Promise.all([
            answerQuestionsFromContext({ question: query, context: context }),
            suggestRelatedQueries({ query: query }),
        ]);

        return {
            answer: answerResult.answer,
            relatedQueries: relatedQueriesResult.relatedQueries,
        };
    } catch (error) {
        console.error(error);
        return { message: 'Failed to get an answer. The knowledge base might be empty or an API error occurred.' };
    }
}
