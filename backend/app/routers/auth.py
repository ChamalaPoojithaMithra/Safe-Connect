from fastapi import APIRouter
from pydantic import BaseModel
from app.security import create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])

class LoginInput(BaseModel):
    username: str
    password: str

@router.post("/login")
def login(data: LoginInput):
    # DEMO ONLY: replace with hashed-password user table and role checks before real deployment.
    if data.username != "admin" or data.password != "admin123":
        from fastapi import HTTPException
        raise HTTPException(401, "Invalid username or password")
    return {"access_token": create_access_token(data.username), "token_type": "bearer"}
