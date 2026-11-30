from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from app.core.allocation import allocate_memory
from app.core.optimization import apply_coalescing, apply_compaction, deallocate_process

router = APIRouter()


class MemoryBlock(BaseModel):
    id: Optional[str] = None
    size: int
    is_free: bool = True
    process_size: int = 0
    internal_frag: int = 0


class AllocateRequest(BaseModel):
    blocks: List[MemoryBlock]
    process_id: str
    process_size: int
    algorithm: str = "first_fit"  # first_fit, best_fit, worst_fit, next_fit
    mode: str = "dynamic"         # fixed atau dynamic
    last_index: int = 0


class DeallocateRequest(BaseModel):
    blocks: List[MemoryBlock]
    process_id: str
    mode: str = "dynamic"
    auto_coalesce: bool = True


class OptimizeRequest(BaseModel):
    blocks: List[MemoryBlock]


@router.post("/allocate")
def api_allocate(req: AllocateRequest):
    blocks_dict = [b.model_dump() for b in req.blocks]
    return allocate_memory(
        blocks=blocks_dict,
        process_id=req.process_id,
        process_size=req.process_size,
        algorithm=req.algorithm,
        mode=req.mode,
        last_index=req.last_index
    )


@router.post("/deallocate")
def api_deallocate(req: DeallocateRequest):
    blocks_dict = [b.model_dump() for b in req.blocks]
    found, updated = deallocate_process(
        blocks=blocks_dict,
        process_id=req.process_id,
        mode=req.mode,
        auto_coalesce=req.auto_coalesce
    )
    return {
        "success": found,
        "message": f"Buku {req.process_id} dikeluarkan." if found else "Buku tidak ditemukan.",
        "blocks": updated
    }


@router.post("/coalesce")
def api_coalesce(req: OptimizeRequest):
    blocks_dict = [b.model_dump() for b in req.blocks]
    return {"blocks": apply_coalescing(blocks_dict)}


@router.post("/compact")
def api_compact(req: OptimizeRequest):
    blocks_dict = [b.model_dump() for b in req.blocks]
    return {"blocks": apply_compaction(blocks_dict)}