from sqlalchemy import Column, Integer, String, Text, DateTime, Float, JSON
from sqlalchemy.sql import func
from database import Base

class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    description = Column(Text, nullable=False)
    severity = Column(String, index=True) # e.g. High, Medium, Low
    category = Column(String, index=True)
    status = Column(String, default="Open") # Open, Assigned, Resolved
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    translated_description = Column(Text, nullable=True) # Agent translation if any

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    role = Column(String, default="fan") # fan, staff, admin
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class FeatureStore(Base):
    __tablename__ = "feature_store"
    
    id = Column(Integer, primary_key=True, index=True)
    feature_name = Column(String, unique=True, index=True)
    feature_value = Column(JSON) # Store features as JSON
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())

class DataCatalog(Base):
    __tablename__ = "data_catalog"
    
    id = Column(Integer, primary_key=True, index=True)
    dataset_name = Column(String, unique=True, index=True)
    description = Column(Text)
    lineage = Column(JSON) # e.g., source systems, transformation logic
    created_at = Column(DateTime(timezone=True), server_default=func.now())
