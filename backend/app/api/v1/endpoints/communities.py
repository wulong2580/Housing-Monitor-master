from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.models.community import Community as CommunityModel
from app.schemas.community import Community, CommunityCreate, CommunityUpdate

router = APIRouter()


@router.get("/", response_model=List[Community])
def get_communities(
    skip: int = 0,
    limit: int = 100,
    region_id: Optional[int] = None,
    db: Session = Depends(get_db),
):
    query = db.query(CommunityModel)
    if region_id:
        query = query.filter(CommunityModel.region_id == region_id)
    communities = query.offset(skip).limit(limit).all()
    return communities


@router.get("/{community_id}", response_model=Community)
def get_community(community_id: int, db: Session = Depends(get_db)):
    community = db.query(CommunityModel).filter(CommunityModel.id == community_id).first()
    if not community:
        raise HTTPException(status_code=404, detail="Community not found")
    return community


@router.post("/", response_model=Community)
def create_community(community: CommunityCreate, db: Session = Depends(get_db)):
    db_community = CommunityModel(**community.dict())
    db.add(db_community)
    db.commit()
    db.refresh(db_community)
    return db_community


@router.put("/{community_id}", response_model=Community)
def update_community(
    community_id: int, community: CommunityUpdate, db: Session = Depends(get_db)
):
    db_community = (
        db.query(CommunityModel).filter(CommunityModel.id == community_id).first()
    )
    if not db_community:
        raise HTTPException(status_code=404, detail="Community not found")
    for key, value in community.dict(exclude_unset=True).items():
        setattr(db_community, key, value)
    db.commit()
    db.refresh(db_community)
    return db_community


@router.delete("/{community_id}")
def delete_community(community_id: int, db: Session = Depends(get_db)):
    db_community = (
        db.query(CommunityModel).filter(CommunityModel.id == community_id).first()
    )
    if not db_community:
        raise HTTPException(status_code=404, detail="Community not found")
    db.delete(db_community)
    db.commit()
    return {"message": "Community deleted successfully"}
