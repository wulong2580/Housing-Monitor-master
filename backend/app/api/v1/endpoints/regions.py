from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models.region import Region as RegionModel
from app.schemas.region import Region, RegionCreate, RegionUpdate

router = APIRouter()


@router.get("/", response_model=List[Region])
def get_regions(
    skip: int = 0,
    limit: int = 100,
    level: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(RegionModel)
    if level:
        query = query.filter(RegionModel.level == level)
    regions = query.offset(skip).limit(limit).all()
    return regions


@router.get("/{region_id}", response_model=Region)
def get_region(region_id: int, db: Session = Depends(get_db)):
    region = db.query(RegionModel).filter(RegionModel.id == region_id).first()
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")
    return region


@router.post("/", response_model=Region)
def create_region(region: RegionCreate, db: Session = Depends(get_db)):
    db_region = RegionModel(**region.dict())
    db.add(db_region)
    db.commit()
    db.refresh(db_region)
    return db_region


@router.put("/{region_id}", response_model=Region)
def update_region(region_id: int, region: RegionUpdate, db: Session = Depends(get_db)):
    db_region = db.query(RegionModel).filter(RegionModel.id == region_id).first()
    if not db_region:
        raise HTTPException(status_code=404, detail="Region not found")
    for key, value in region.dict(exclude_unset=True).items():
        setattr(db_region, key, value)
    db.commit()
    db.refresh(db_region)
    return db_region


@router.delete("/{region_id}")
def delete_region(region_id: int, db: Session = Depends(get_db)):
    db_region = db.query(RegionModel).filter(RegionModel.id == region_id).first()
    if not db_region:
        raise HTTPException(status_code=404, detail="Region not found")
    db.delete(db_region)
    db.commit()
    return {"message": "Region deleted successfully"}
