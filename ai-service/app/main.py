from pathlib import Path
import chromadb
from fastapi import FastAPI
from pydantic import BaseModel
from embeddings.ingest import COLLECTION_NAME, VECTORSTORE_DIR, ingest_documents

app = FastAPI(title="Study Career Guide RAG Service", version="1.0.0")


class QueryRequest(BaseModel):
    query: str
    top_k: int = 4


def get_collection():
    VECTORSTORE_DIR.mkdir(parents=True, exist_ok=True)
    client = chromadb.PersistentClient(path=str(VECTORSTORE_DIR))
    collection = client.get_or_create_collection(name=COLLECTION_NAME)
    if collection.count() == 0:
        ingest_documents()
        collection = client.get_or_create_collection(name=COLLECTION_NAME)
    return collection


@app.get("/health")
def health():
    return {"status": "ok", "service": "study-career-guide-rag"}


@app.post("/rag/ingest")
def trigger_ingest():
    count = ingest_documents()
    return {"status": "ok", "indexed_chunks": count}


@app.post("/rag/query")
def query_rag(payload: QueryRequest):
    collection = get_collection()
    result = collection.query(query_texts=[payload.query], n_results=max(1, min(payload.top_k, 8)))
    docs = result.get("documents", [[]])[0]
    metas = result.get("metadatas", [[]])[0]

    items = []
    for doc, meta in zip(docs, metas):
        items.append({
            "content": doc,
            "source": (meta or {}).get("source", "knowledge_base.md"),
        })
    return {"query": payload.query, "results": items}
