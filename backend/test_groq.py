from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os

load_dotenv()

key = os.getenv("GROQ_API_KEY")

print(f"Checking Key: {key[:10]}...") 

try:
    chat = ChatGroq(temperature=0, model_name="llama-3.1-8b-instant", api_key=key)

    
    print("Sending request to Groq...")
    response = chat.invoke("Hello, are you working?")
    
    print("\n✅ SUCCESS!")
    print(response.content)
except Exception as e:
    print("\n❌ FAILURE!")
    print(e)