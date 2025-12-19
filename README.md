# 🚀 Lumina: Intelligent RAG Document Assistant

Lumina is a full-stack AI application that transforms static PDF documents into interactive conversations. It leverages **RAG (Retrieval-Augmented Generation)** technology to provide accurate, context-aware answers with source citations.

## 🌟 Key Features (Engineering Highlights)

*   **Hybrid AI Architecture:** Implements a Strategy Pattern to seamlessly switch between **Local LLMs (Ollama)** for data privacy and **Cloud LLMs (Groq/Llama 3)** for high-performance inference based on the environment context.
*   **Privacy-First Design:** Utilizes local embeddings (HuggingFace) and local vector storage (ChromaDB) ensuring sensitive document data never leaves the server during the ingestion phase.
*   **Optimized Performance:** Features global model initialization to eliminate "cold start" latency, ensuring rapid response times.
*   **Modern UI/UX:** A cinematic, focus-centric interface built with **React, Vite, and Tailwind CSS**, featuring optimistic UI updates and real-time loading states.

## 🛠️ Tech Stack

### Backend
*   **Framework:** Python (FastAPI)
*   **Orchestration:** LangChain
*   **Vector DB:** ChromaDB (Persistent Storage)
*   **LLMs:** Ollama (Local/Llama3), Groq (Cloud/Llama3)
*   **Embeddings:** HuggingFace (`all-MiniLM-L6-v2`)

### Frontend
*   **Library:** React.js (Vite)
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **State Management:** React Hooks

## 🧠 How It Works (The Pipeline)

1.  **Ingestion:** The PDF is parsed, split into semantic chunks, embedded using a local model, and indexed in ChromaDB.
2.  **Retrieval:** User queries are converted to vectors to perform a similarity search (K-Nearest Neighbors).
3.  **Generation:** The system constructs a strict prompt with the retrieved context and feeds it to the selected LLM (Local or Cloud) to generate the final answer with citations.


*Engineered with ❤️ by Ghalia Taib Saleh*






