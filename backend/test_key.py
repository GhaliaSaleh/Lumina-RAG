from langchain_google_genai import GoogleGenerativeAIEmbeddings
from dotenv import load_dotenv
import os

load_dotenv()

key = os.getenv("GOOGLE_API_KEY")

print(f"1. Checking Key: {key[:5]}... (Is it loaded?)")

try:
    print("2. Trying to talk to Google...")
    embeddings = GoogleGenerativeAIEmbeddings(model="models/text-embedding-004", google_api_key=key)
    result = embeddings.embed_query("Hello World")
    print("3. SUCCESS! ✅ Google accepted the key.")
    print(f"Vector length: {len(result)}")
except Exception as e:
    print("\n❌ FAILURE! Google rejected the key.")
    print(f"Error details: {e}")




   