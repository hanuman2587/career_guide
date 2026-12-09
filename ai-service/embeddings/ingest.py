from pathlib import Path
import chromadb
from langchain_text_splitters import RecursiveCharacterTextSplitter

BASE_DIR = Path(__file__).resolve().parent.parent
DOC_PATH = BASE_DIR / "documents" / "knowledge_base.md"
VECTORSTORE_DIR = BASE_DIR / "vectorstore"
COLLECTION_NAME = "study_career_guide"


def ingest_documents() -> int:
    text = DOC_PATH.read_text(encoding="utf-8")
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80)
    chunks = splitter.split_text(text)

    VECTORSTORE_DIR.mkdir(parents=True, exist_ok=True)
    client = chromadb.PersistentClient(path=str(VECTORSTORE_DIR))
    collection = client.get_or_create_collection(name=COLLECTION_NAME)

    ids = [f"kb-chunk-{idx}" for idx in range(len(chunks))]
    metadatas = [{"source": "knowledge_base.md", "chunk": idx} for idx in range(len(chunks))]

    collection.upsert(ids=ids, documents=chunks, metadatas=metadatas)
    return len(chunks)


if __name__ == "__main__":
    count = ingest_documents()
    print(f"Indexed {count} chunks into ChromaDB at {VECTORSTORE_DIR}")
