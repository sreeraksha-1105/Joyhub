import json
import os
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

# Load movies safely
try:
    with open("backend/movies.json", "r") as f:
        MOVIES = json.load(f)
except FileNotFoundError:
    MOVIES = []

class Query(BaseModel):
    text: str

@router.post("/ask")
def ask_joy(query: Query):
    text = query.text.lower()
    results = []
    
    # Simple keyword matching
    for movie in MOVIES:
        if movie.get('genre', '').lower() in text or movie.get('title', '').lower() in text or movie.get('description', '').lower() in text:
            results.append(movie['title'])
            
    if results:
        # Limit to 3
        top_results = results[:3]
        return {"response": f"Based on your request, I recommend checking out: {', '.join(top_results)}."}
    
    return {"response": "I couldn't find any specific movies matching that. Try asking for 'Action', 'Romance', or specific titles."}
