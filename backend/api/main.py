from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Allow frontend origin(s)
origins = [
    "http://localhost:5173",   # Vite dev server
    "http://127.0.0.1:5173",   # sometimes Vite runs on this
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,       # or ["*"] to allow all (not safe for prod)
    allow_credentials=True,
    allow_methods=["*"],         # ["GET", "POST", "PUT", "DELETE"]
    allow_headers=["*"],         # allow all headers
)
# In-memory storage (replace later with a DB)
items_db = []
item_id_counter = 1

# Schema (like your frontend's Item type)


class Item(BaseModel):
    id: int
    name: str
    description: str


class ItemCreate(BaseModel):
    name: str
    description: str


@app.get("/items", response_model=List[Item])
def get_items():
    return items_db


@app.post("/items", response_model=Item)
def create_items(item: ItemCreate):
    global item_id_counter
    new_item = Item(id=item_id_counter, **item.model_dump())
    items_db.append(new_item)
    item_id_counter += 1
    return new_item


@app.delete("/items/{item_id}")
def delete_item(item_id: int):
    for i, existing_item in enumerate(items_db):
        if existing_item.id == item_id:
            items_db.pop(i)
            return {"message": "Item Deleted"}
    raise HTTPException(status_code=404, detail="Item not found")


@app.put("/items/{item_id}", response_model=Item)
def update_item(item_id: int, item: ItemCreate):
     for i, existing_item in enumerate(items_db):
        if existing_item.id == item_id:
           updated_item = Item(id=item_id, **item.model_dump())
           items_db[i] = updated_item
        return updated_item
     raise HTTPException(status_code=404,detail="Item not found")