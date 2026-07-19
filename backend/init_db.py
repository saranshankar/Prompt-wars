import asyncio
import json
import pathlib
import numpy as np
from sentence_transformers import SentenceTransformer
from database import engine, Base
from models import Incident

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        print("SQLite database initialized.")

def seed_faqs_in_memory():
    print("Loading embedding model (this may take a moment)...")
    model = SentenceTransformer('all-MiniLM-L6-v2')
    
    data_dir = pathlib.Path(__file__).parent / "data"
    
    with open(data_dir / "faqs.json", "r") as f:
        faqs = json.load(f)

    print("Generating embeddings for in-memory RAG...")
    embedded_faqs = []
    for faq in faqs:
        text_to_embed = f"{faq['topic']}: {faq['content']}"
        embedding = model.encode(text_to_embed).tolist()
        embedded_faqs.append({
            "topic": faq["topic"],
            "content": faq["content"],
            "embedding": embedding
        })
    
    # Save the embedded faqs to a cache file
    with open(data_dir / "faqs_embedded.json", "w") as f:
        json.dump(embedded_faqs, f)
    print("In-memory RAG cache created successfully.")

if __name__ == "__main__":
    asyncio.run(init_db())
    seed_faqs_in_memory()
