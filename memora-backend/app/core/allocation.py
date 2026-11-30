def _place_book(blocks: list, index: int, process_id: str, process_size: int, mode: str) -> list:
    """Helper untuk menempatkan buku ke blok target sesuai mode partisi."""
    target = blocks[index]

    if mode == "fixed":
        # Partisi tetap: sekat tidak dipecah, sisa ruang jadi fragmentasi internal
        target["id"] = process_id
        target["is_free"] = False
        target["process_size"] = process_size
        target["internal_frag"] = target["size"] - process_size
    else:
        # Partisi dinamis: pecah blok jika ada sisa ruang
        remaining = target["size"] - process_size
        blocks[index] = {
            "id": process_id,
            "size": process_size,
            "is_free": False,
            "process_size": process_size,
            "internal_frag": 0
        }
        if remaining > 0:
            blocks.insert(index + 1, {
                "id": None,
                "size": remaining,
                "is_free": True,
                "process_size": 0,
                "internal_frag": 0
            })

    return blocks


def allocate_memory(
    blocks: list,
    process_id: str,
    process_size: int,
    algorithm: str = "first_fit",
    mode: str = "dynamic",
    last_index: int = 0
):
    """Menjalankan algoritma alokasi dan mengembalikan status serta state rak terbaru."""
    n = len(blocks)
    chosen_index = -1

    if algorithm == "first_fit":
        for i in range(n):
            if blocks[i]["is_free"] and blocks[i]["size"] >= process_size:
                chosen_index = i
                break

    elif algorithm == "best_fit":
        min_diff = float("inf")
        for i in range(n):
            if blocks[i]["is_free"] and blocks[i]["size"] >= process_size:
                diff = blocks[i]["size"] - process_size
                if diff < min_diff:
                    min_diff = diff
                    chosen_index = i

    elif algorithm == "worst_fit":
        max_diff = -1
        for i in range(n):
            if blocks[i]["is_free"] and blocks[i]["size"] >= process_size:
                diff = blocks[i]["size"] - process_size
                if diff > max_diff:
                    max_diff = diff
                    chosen_index = i

    elif algorithm == "next_fit":
        start = last_index % n if n > 0 else 0
        for step in range(n):
            idx = (start + step) % n
            if blocks[idx]["is_free"] and blocks[idx]["size"] >= process_size:
                chosen_index = idx
                break

    # Jika celah ditemukan
    if chosen_index != -1:
        updated_blocks = _place_book(blocks, chosen_index, process_id, process_size, mode)
        return {
            "success": True,
            "message": f"Buku {process_id} berhasil dialokasikan menggunakan {algorithm}.",
            "external_fragmentation": False,
            "last_index": chosen_index,
            "blocks": updated_blocks
        }

    # Jika gagal, cek apakah penyebabnya Fragmentasi Eksternal
    total_free = sum(b["size"] for b in blocks if b["is_free"])
    is_ext_frag = total_free >= process_size

    msg = (
        "Fragmentasi Eksternal Terdeteksi: Total ruang kosong cukup, tetapi terpecah."
        if is_ext_frag
        else "Memori tidak mencukupi untuk buku ini."
    )

    return {
        "success": False,
        "message": msg,
        "external_fragmentation": is_ext_frag,
        "last_index": last_index,
        "blocks": blocks
    }