🚀 Smart Support: AI-Powered Semantic Search (RAG)
A full-stack prototype built with Firebase Studio and Genkit. This application uses Retrieval-Augmented Generation (RAG) to answer user questions based specifically on your custom uploaded data.

🛠️ Tech Stack
Framework: Next.js (App Router)

Backend: Firebase Genkit & Cloud Functions

Database: Cloud Firestore (with Vector Search enabled)

AI Models: Gemini 2.5 Pro (Reasoning) and Text-Embedding-004 (Vectorization)

Security: Firebase App Check & Firebase Auth

✨ Features
Semantic Querying: Understands the intent behind questions, not just keywords.

Vector Database: Stores document "embeddings" directly in Firestore for high-speed retrieval.

Admin Ingestion: A dedicated flow to chunk documents and add them to the knowledge base.

Contextual Guardrails: The AI is instructed to only answer from the provided data to prevent hallucinations.

📦 Setup Instructions
1. Firebase Project Configuration
Go to the Firebase Console.

Enable Firestore Database and choose a location.

Go to the Extensions tab and install the "Vector Search with Cloud Firestore" extension.

2. Environment Variables
Create a .local.env file in the root directory and add your keys:

Code snippet

GOOGLE_GENAI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_FIREBASE_API_KEY=your_fb_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
3. Installation
Bash

npm install
npm run dev
📖 How to Use
Upload Data: Navigate to the /admin route to upload your text or PDF documents. This triggers the embedding function to store them in Firestore.

Ask Questions: Use the main search bar to ask questions.

View Results: The app will retrieve the most relevant chunks and use Gemini to synthesize a final, cited answer.
