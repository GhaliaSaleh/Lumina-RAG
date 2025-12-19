from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_ollama import ChatOllama
from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os

load_dotenv()

CHROMA_PATH = "chroma_db"


print("--- Initializing Embeddings Model... ---")
embedding_function = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

print("--- Connecting to Vector Database... ---")
db = Chroma(
    persist_directory=CHROMA_PATH, 
    embedding_function=embedding_function
)


def process_pdf(file_path: str):
    print(f"--- Loading PDF: {file_path} ---")
    loader = PyPDFLoader(file_path)
    docs = loader.load()
    
    print("--- Splitting ---")
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=100
    )
    chunks = text_splitter.split_documents(docs)
    db.add_documents(chunks)
    return len(chunks)

def answer_question(question: str):
    print(f"--- Asking: {question} ---")
    
    results = db.similarity_search(question, k=3)
    context_text = "\n\n".join([doc.page_content for doc in results])
    
    prompt = f"""
    You are an intelligent assistant named Lumina. 
    Answer the question based ONLY on the following context:
    Context: {context_text}
    Question: {question}
    If the answer is not in the context, say: "I cannot find this information in the document."
    """
    
    
    env = os.getenv("APP_ENV", "local") 
    
    model = None
    
    if env == "production":
        print("🚀 Mode: Production (Using Groq Cloud)")
        groq_api_key = os.getenv("GROQ_API_KEY")
        if not groq_api_key:
            return {"error": "Groq API Key missing in production!"}
            
        model = ChatGroq(
            model="llama-3.1-8b-instant",
            api_key=groq_api_key,
            temperature=0.3
        )
        
    else:
        print("🏠 Mode: Local (Using Ollama)")
        model = ChatOllama(
            model="llama3.1",
            temperature=0.3
        )
    
    try:
        response = model.invoke(prompt)
        return {
            "answer": response.content,
            "sources": [doc.metadata for doc in results]
        }
    except Exception as e:
        return {"error": str(e), "message": f"Error in {env} mode."}