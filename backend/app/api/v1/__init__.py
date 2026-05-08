from fastapi import APIRouter
from app.api.v1.endpoints import regions, communities, monitoring, risk, prediction

api_router = APIRouter()

api_router.include_router(regions.router, prefix="/regions", tags=["regions"])
api_router.include_router(communities.router, prefix="/communities", tags=["communities"])
api_router.include_router(monitoring.router, prefix="/monitoring", tags=["monitoring"])
api_router.include_router(risk.router, prefix="/risk", tags=["risk"])
api_router.include_router(prediction.router, prefix="/prediction", tags=["prediction"])
