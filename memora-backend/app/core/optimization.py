def apply_coalescing(blocks: list) -> list:
    """Menggabungkan blok kosong (free holes) yang bersebelahan pada mode Dynamic."""
    i = 0
    while i < len(blocks) - 1:
        if blocks[i]["is_free"] and blocks[i + 1]["is_free"]:
            blocks[i]["size"] += blocks[i + 1]["size"]
            blocks.pop(i + 1)
        else:
            i += 1
    return blocks


def apply_compaction(blocks: list) -> list:
    """Menggeser semua buku terisi ke kiri dan menyatukan ruang kosong di kanan."""
    allocated_blocks = []
    total_free_size = 0

    for block in blocks:
        if block["is_free"]:
            total_free_size += block["size"]
        else:
            allocated_blocks.append(block)

    if total_free_size > 0:
        allocated_blocks.append({
            "id": None,
            "size": total_free_size,
            "is_free": True,
            "process_size": 0,
            "internal_frag": 0
        })

    return allocated_blocks


def deallocate_process(blocks: list, process_id: str, mode: str = "dynamic", auto_coalesce: bool = True):
    """Menarik buku keluar dari rak berdasarkan process_id."""
    found = False
    for block in blocks:
        if not block["is_free"] and block["id"] == process_id:
            block["id"] = None
            block["is_free"] = True
            block["process_size"] = 0
            block["internal_frag"] = 0
            found = True
            break

    if found and mode == "dynamic" and auto_coalesce:
        blocks = apply_coalescing(blocks)

    return found, blocks