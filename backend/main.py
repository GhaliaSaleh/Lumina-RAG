from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware 
from rag import process_pdf, answer_question
from pydantic import BaseModel
import shutil
import os
from dotenv import load_dotenv

class QuestionRequest(BaseModel):
    question: str

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    print("⚠️ تحذير: لم يتم العثور على مفتاح Google API في ملف .env")


app = FastAPI(
    title="Lumina AI",
    description="Engineered by [Ghalia Saleh] - RAG System -Your Intelligent Document Assistant",
    version="1.0.0"
)    


app.add_middleware(
    CORSMiddleware,
   
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],  
)

@app.get("/")
def health_check():
    return {
        "status": "Running",
        "system": "Lumina AI",
        "developer": "Ready to Code"
    }


@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    os.makedirs("data", exist_ok=True)
    save_path = f"data/{file.filename}"
    
    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    num_chunks = process_pdf(save_path)
    
    return {
        "status": "Success", 
        "filename": file.filename,
        "chunks_created": num_chunks, 
        "message": "File processed and embedded successfully"
    }


@app.post("/ask")
def ask_ai(request: QuestionRequest):
    response = answer_question(request.question)
    return response