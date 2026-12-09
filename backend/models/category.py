from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, Integer, String
from sqlalchemy.orm import relationship

from .base import Base


# Your model inherits from Base
class Category(Base):
    __tablename__ = "categories"  # This becomes the table name

    id = Column(Integer, primary_key=True, index=True)  # This becomes a column
    name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    todos = relationship("Todo", backref="categories")
