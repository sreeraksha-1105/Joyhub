from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class User(BaseModel):
    username: str
    password: str

@router.post("/signup")
def signup(user: User):
    # In a real app, save to DB.
    return {"message": "User created successfully", "username": user.username}

@router.post("/login")
def login(user: User):
    # Mock auth: accepts any username, check if password is 'password' for demo, 
    # or just allow everything for 'test'. 
    # Let's simple allow any non-empty login for this MVP or specific test user.
    if user.password: 
         return {"message": "Login successful", "token": "fake-jwt-token", "username": user.username}
    raise HTTPException(status_code=401, detail="Invalid credentials")
