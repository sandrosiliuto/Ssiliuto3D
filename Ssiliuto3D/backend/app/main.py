from fastapi import FastAPI
from app.routers.generate import router
app = FastAPI(title="Ssiliuto3D API")
app.include_router(router)