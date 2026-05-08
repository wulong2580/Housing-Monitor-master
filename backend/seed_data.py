"""
Mock data seeding script for development and testing
"""
import sys
from pathlib import Path

# Add parent directory to path
sys.path.insert(0, str(Path(__file__).parent.parent))

from datetime import datetime, timedelta
import random
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.models import Region, Community, Enterprise, Customer, Property, Transaction, MarketIndicator


def seed_regions(db: Session):
    """Create sample regions for Weihai city"""
    regions_data = [
        {"name": "威海市", "code": "371000", "level": "city", "parent_id": None, "longitude": 122.116, "latitude": 37.513, "population": 2800000, "gdp": 350000000000},
        {"name": "环翠区", "code": "371002", "level": "district", "parent_id": 1, "longitude": 122.094, "latitude": 37.501, "population": 500000, "gdp": 80000000000},
        {"name": "文登区", "code": "371003", "level": "district", "parent_id": 1, "longitude": 122.057, "latitude": 37.196, "population": 550000, "gdp": 75000000000},
        {"name": "荣成市", "code": "371082", "level": "district", "parent_id": 1, "longitude": 122.487, "latitude": 37.165, "population": 650000, "gdp": 90000000000},
        {"name": "乳山市", "code": "371083", "level": "district", "parent_id": 1, "longitude": 121.538, "latitude": 36.894, "population": 450000, "gdp": 55000000000},
        {"name": "高新技术开发区", "code": "371001", "level": "area", "parent_id": 2, "longitude": 122.076, "latitude": 37.456, "population": 200000, "gdp": 60000000000},
        {"name": "经济技术开发区", "code": "371004", "level": "area", "parent_id": 2, "longitude": 122.118, "latitude": 37.489, "population": 180000, "gdp": 55000000000},
    ]

    for data in regions_data:
        region = Region(**data)
        db.add(region)
    db.commit()
    print(f"Created {len(regions_data)} regions")


def seed_communities(db: Session):
    """Create sample communities"""
    developers = ["万科", "恒大", "碧桂园", "保利", "中海", "华润置地", "龙湖", "绿城"]

    communities_data = []
    for i in range(50):
        region_id = random.randint(2, 7)
        communities_data.append({
            "name": f"第{i+1}社区",
            "region_id": region_id,
            "address": f"区域{region_id}街道{i+1}号",
            "developer": random.choice(developers),
            "build_year": random.randint(2010, 2023),
            "building_count": random.randint(5, 30),
            "house_count": random.randint(500, 3000),
            "area_min": random.randint(50, 80),
            "area_max": random.randint(120, 200),
            "price_avg": random.randint(8000, 18000),
            "potential_score": round(random.uniform(60, 95), 2),
            "longitude": 122.0 + random.uniform(-0.5, 0.5),
            "latitude": 37.3 + random.uniform(-0.5, 0.5),
            "transport_score": round(random.uniform(60, 95), 2),
            "education_score": round(random.uniform(60, 95), 2),
            "medical_score": round(random.uniform(60, 95), 2),
            "commercial_score": round(random.uniform(60, 95), 2),
        })

    for data in communities_data:
        community = Community(**data)
        db.add(community)
    db.commit()
    print(f"Created {len(communities_data)} communities")


def seed_enterprises(db: Session):
    """Create sample real estate enterprises"""
    enterprises_data = []
    names = ["威海地产", "山东置业", "青岛建工", "烟台房产", "潍坊开发", "济南建设", "东营地产", "日照置业"]

    for i, name in enumerate(names):
        enterprises_data.append({
            "name": f"{name}{i+1}有限公司",
            "code": f"ENT{i+1:04d}",
            "region_id": random.randint(2, 7),
            "registered_capital": random.randint(1000, 50000) * 10000,
            "employee_count": random.randint(50, 500),
            "establishment_date": datetime(random.randint(2010, 2020), random.randint(1, 12), 1),
            "business_scope": "房地产开发、销售、物业管理",
            "risk_level_b1": round(random.uniform(1.0, 3.0), 2),
            "risk_level_b2": round(random.uniform(1.0, 3.0), 2),
            "risk_level_b3": round(random.uniform(1.0, 3.0), 2),
            "overall_risk_level": random.randint(1, 3),
            "market_share": round(random.uniform(1.0, 15.0), 2),
            "intelligence_level": round(random.uniform(60, 95), 2),
            "construction_quality": round(random.uniform(70, 95), 2),
            "development_speed": round(random.uniform(60, 90), 2),
            "land_reserve": round(random.uniform(50, 500), 2),
            "customer_satisfaction": round(random.uniform(70, 95), 2),
        })

    for data in enterprises_data:
        enterprise = Enterprise(**data)
        db.add(enterprise)
    db.commit()
    print(f"Created {len(enterprises_data)} enterprises")


def seed_customers(db: Session):
    """Create sample customers"""
    occupations = ["软件工程师", "教师", "医生", "销售", "财务", "公务员", "企业家", "自由职业"]
    need_types = ["刚需", "改善性", "学区", "享受型", "投资型", "养老型"]

    customers_data = []
    for i in range(100):
        age = random.randint(22, 65)
        customers_data.append({
            "name": f"客户{i+1}",
            "age": age,
            "gender": random.choice(["男", "女"]),
            "phone": f"138{random.randint(10000000, 99999999)}",
            "region_id": random.randint(2, 7),
            "occupation": random.choice(occupations),
            "income_level": random.choice(["低", "中", "中高", "高"]),
            "purchase_need_type": random.choice(need_types),
            "focus_points": str(random.sample(["价格", "地段", "户型", "配套", "学区", "交通"], random.randint(2, 4))),
            "budget_min": random.randint(50, 150) * 10000,
            "budget_max": random.randint(150, 400) * 10000,
        })

    for data in customers_data:
        customer = Customer(**data)
        db.add(customer)
    db.commit()
    print(f"Created {len(customers_data)} customers")


def seed_market_indicators(db: Session):
    """Create sample market indicator data for the past 24 months"""
    base_date = datetime.now() - timedelta(days=730)  # 2 years ago

    for region_id in range(2, 8):
        for month in range(24):
            record_date = base_date + timedelta(days=month * 30)
            price_base = random.randint(9000, 16000)
            price_change = random.uniform(-0.05, 0.1)

            indicator = MarketIndicator(
                region_id=region_id,
                record_date=record_date,
                supply_area=random.randint(50000, 200000),
                supply_count=random.randint(500, 2000),
                demand_area=random.randint(40000, 180000),
                demand_count=random.randint(400, 1800),
                supply_demand_ratio=round(random.uniform(0.8, 1.5), 2),
                transaction_area=random.randint(30000, 150000),
                transaction_count=random.randint(300, 1500),
                transaction_amount=random.randint(300000000, 2000000000),
                transaction_avg_price=price_base,
                price_new=price_base * random.uniform(0.95, 1.05),
                price_secondhand=price_base * random.uniform(0.9, 1.1),
                price_change_rate=round(price_change, 4),
                loan_rate=round(random.uniform(3.5, 5.5), 2),
                loan_amount=random.randint(100000000, 800000000),
                land_supply_area=random.randint(10000, 100000),
                land_transaction_price=random.randint(50000000, 500000000),
                risk_index_k=round(random.uniform(-2, 2), 3),
                warning_level=random.choice(["normal", "low_risk", "high_risk", "normal", "normal"]),
            )
            db.add(indicator)

    db.commit()
    print(f"Created market indicators for 6 regions x 24 months")


def main():
    """Seed all mock data"""
    print("Creating database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        print("\nSeeding data...")
        seed_regions(db)
        seed_communities(db)
        seed_enterprises(db)
        seed_customers(db)
        seed_market_indicators(db)
        print("\nData seeding completed!")
    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    main()
