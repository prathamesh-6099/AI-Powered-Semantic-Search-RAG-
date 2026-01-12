import { collection, addDoc, getDocs, Firestore } from 'firebase/firestore';
import { embedText } from '@/ai/flows/embed-text-flow';
import { cosineSimilarity } from '@/lib/utils';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

const FIRESTORE_COLLECTION = 'documents';

type Document = {
  text: string;
  embedding: number[];
};

export async function saveDocument(db: Firestore, document: Document) {
  try {
    const docRef = await addDoc(collection(db, FIRESTORE_COLLECTION), document);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
    throw new Error("Could not save document to Firestore.");
  }
}

// Helper to initialize a transient Firestore instance for server-side operations
function getDb() {
  const app = initializeApp(firebaseConfig, `transient-${Date.now()}`);
  return getFirestore(app);
}

export async function queryFirestore(question: string): Promise<string> {
  const db = getDb();
  let questionEmbedding: number[];
  try {
    questionEmbedding = await embedText({ text: question });
  } catch (error) {
    console.error("Failed to generate embedding for the question:", error);
    return "Error: Could not process the question for searching.";
  }
  
  const querySnapshot = await getDocs(collection(db, FIRESTORE_COLLECTION));
  const documents: Document[] = [];
  querySnapshot.forEach((doc) => {
    // Basic validation to ensure doc data has text and embedding
    const data = doc.data();
    if (data.text && Array.isArray(data.embedding) && data.embedding.length > 0) {
      documents.push(data as Document);
    }
  });

  if (documents.length === 0) {
    return "There is no data in the knowledge base to answer this question. Please upload a document via the admin page.";
  }

  const similarities = documents.map(doc => ({
    ...doc,
    similarity: cosineSimilarity(questionEmbedding, doc.embedding),
  }));

  similarities.sort((a, b) => b.similarity - a.similarity);

  const topResults = similarities.slice(0, 3);
  
  if (topResults.length === 0 || topResults[0].similarity < 0.7) {
    return "I could not find a relevant answer in the knowledge base for your question.";
  }

  const context = topResults.map(result => result.text).join('\n\n---\n\n');

  return context;
}
