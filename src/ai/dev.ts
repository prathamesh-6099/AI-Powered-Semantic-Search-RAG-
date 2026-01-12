import { config } from 'dotenv';
config();

import '@/ai/flows/answer-questions-from-context.ts';
import '@/ai/flows/generate-summary-from-upload.ts';
import '@/ai/flows/suggest-related-queries.ts';