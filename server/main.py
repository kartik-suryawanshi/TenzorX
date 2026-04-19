import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import requests
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Gemini Setup - User will replace the key
# GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"
genai.configure(api_key=os.getenv("GEMINI_API_KEY", "REPLACE_WITH_YOUR_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

# Mock University Data
UNIVERSITIES = [
    {
        "id": 1,
        "name": "University of Washington",
        "program": "MS in Computer Science",
        "country": "USA",
        "country_flag": "🇺🇸",
        "tuition_usd": 45000,
        "duration": "2 years",
        "tags": ["High placement", "Research-strong", "Industry-connected"],
        "field": "CS",
        "gre_min": 310,
        "cgpa_min": 8.0,
        "match_explanation": "Matched because your CS+ML focus aligns with this program's industry partnerships in Seattle."
    },
    {
        "id": 2,
        "name": "Technical University of Munich",
        "program": "MS in Informatics",
        "country": "Germany",
        "country_flag": "🇩🇪",
        "tuition_usd": 0,
        "duration": "2 years",
        "tags": ["Low tuition", "Research-strong", "PR-friendly"],
        "field": "CS",
        "gre_min": 300,
        "cgpa_min": 7.5,
        "match_explanation": "Germany offers near-zero tuition for high-performing STEM students."
    },
    {
        "id": 3,
        "name": "University of Toronto",
        "program": "Master of Applied Computing",
        "country": "Canada",
        "country_flag": "🇨🇦",
        "tuition_usd": 35000,
        "duration": "1.5 years",
        "tags": ["PR-friendly", "High placement"],
        "field": "CS",
        "gre_min": 315,
        "cgpa_min": 8.5,
        "match_explanation": "Canada surfaces PR-pathway schools with strong post-grad work permits."
    },
    {
        "id": 4,
        "name": "Stanford University",
        "program": "MS in AI",
        "country": "USA",
        "country_flag": "🇺🇸",
        "tuition_usd": 60000,
        "duration": "2 years",
        "tags": ["Research-strong", "High placement", "Entrepreneurship"],
        "field": "CS",
        "gre_min": 325,
        "cgpa_min": 9.0,
        "match_explanation": "Top-tier program for students aiming for silicon valley leadership."
    },
    {
        "id": 5,
        "name": "RWTH Aachen University",
        "program": "MS in Data Science",
        "country": "Germany",
        "country_flag": "🇩🇪",
        "tuition_usd": 500,
        "duration": "2 years",
        "tags": ["Low tuition", "Industry-connected"],
        "field": "CS",
        "gre_min": 305,
        "cgpa_min": 7.0,
        "match_explanation": "Excellent ROI with world-class engineering reputation."
    }
]

class Profile(BaseModel):
    field: str
    country: str
    cgpa: float
    gre: Optional[int] = None
    budget_inr: float
    goal: str

class AdmissionInput(BaseModel):
    cgpa: float
    gre: int
    toefl: int
    research_papers: int
    work_exp: int
    internship_quality: str

class ChatMessage(BaseModel):
    message: str
    history: List[dict]

@app.get("/exchange-rates")
def get_exchange_rates():
    try:
        response = requests.get("https://open.er-api.com/v6/latest/USD")
        data = response.json()
        return {"rates": data["rates"]}
    except Exception:
        # Fallback to fixed rate if API fails
        return {"rates": {"INR": 83.5, "CAD": 1.35, "EUR": 0.92, "USD": 1.0}}

@app.post("/recommend-universities")
def recommend_universities(profile: Profile):
    # Simplified filtering logic
    filtered = [u for u in UNIVERSITIES if u["field"] == profile.field or profile.field == "All"]
    
    if profile.country != "All":
        filtered = [u for u in filtered if u["country"] == profile.country]
    
    # Matching logic: budget check (approximate conversion)
    # We'll calculate match score based on GPA and GRE
    recommendations = []
    for u in filtered:
        score = 0
        if profile.cgpa >= u["cgpa_min"]: score += 40
        if profile.gre and profile.gre >= u["gre_min"]: score += 30
        
        # Salary outcome mock weight
        score += 30 # placeholder
        
        recommendations.append({
            **u,
            "match_percentage": min(98, score + (10 if profile.goal in u["tags"] else 0))
        })
    
    return sorted(recommendations, key=lambda x: x["match_percentage"], reverse=True)[:6]

@app.post("/predict-admission")
def predict_admission(input: AdmissionInput):
    # Weights: GPA 30%, GRE 25%, TOEFL 15%, research 18%, work exp 10%, internships 7%
    gpa_score = (input.cgpa / 10.0) * 30
    gre_score = (input.gre / 340.0) * 25
    toefl_score = (input.toefl / 120.0) * 15
    research_score = min(18, input.research_papers * 6)
    work_score = min(10, input.work_exp * 2.5)
    
    internship_map = {"none": 0, "1 internship": 3, "2–3 internships": 5, "strong projects": 7}
    intern_score = internship_map.get(input.internship_quality, 0)
    
    base_score = gpa_score + gre_score + toefl_score + research_score + work_score + intern_score
    
    # Tiers
    return {
        "reach": max(5, int(base_score * 0.4)),
        "match_high": max(10, int(base_score * 0.7)),
        "match": max(20, int(base_score * 0.9)),
        "safe": min(99, int(base_score * 1.2)),
        "insight": "Your GRE is your strongest signal. Weak area: limited research output. Recommended action: Add a strong SOP that compensates through industry project depth."
    }

@app.post("/mentor-chat")
async def mentor_chat(chat: ChatMessage):
    prompt = f"""
    You are EduPath AI Mentor, a specialized study-abroad mentor who knows Indian education lending deeply (Poonawalla Fincorp, Avanse, Auxilo, HDFC Credila).
    The user message is: {chat.message}
    Maintain a professional yet encouraging tone. Every response should end with a nudge toward the next tool (Navigator, ROI Calc, Loan Funnel).
    """
    try:
        response = model.generate_content(prompt)
        return {"response": response.text}
    except Exception as e:
        return {"response": "I'm having trouble connecting to my brain right now, but I'd love to help you with your visa or loan questions!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
