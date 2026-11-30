export function applyCoalescing(blocks) {
  const next = blocks.map((b) => ({ ...b }));
  let i = 0;
  while (i < next.length - 1) {
    if (next[i].is_free && next[i + 1].is_free) {
      next[i].size += next[i + 1].size;
      next.splice(i + 1, 1);
    } else {
      i++;
    }
  }
  return next;
}

export function applyCompaction(blocks) {
  const allocated = [];
  let totalFree = 0;

  for (const block of blocks) {
    if (block.is_free) {
      totalFree += block.size;
    } else {
      allocated.push({ ...block });
    }
  }

  if (totalFree > 0) {
    allocated.push({
      id: null,
      size: totalFree,
      is_free: true,
      process_size: 0,
      internal_frag: 0,
      color: null,
    });
  }

  return allocated;
}

export function allocateMemory(
  blocks,
  processId,
  processSize,
  algorithm = "first_fit",
  mode = "dynamic",
  lastIndex = 0,
  color = "#3b82f6"
) {
  const next = blocks.map((b) => ({ ...b }));
  const n = next.length;
  let chosenIndex = -1;

  if (algorithm === "first_fit") {
    for (let i = 0; i < n; i++) {
      if (next[i].is_free && next[i].size >= processSize) {
        chosenIndex = i;
        break;
      }
    }
  } else if (algorithm === "best_fit") {
    let minDiff = Infinity;
    for (let i = 0; i < n; i++) {
      if (next[i].is_free && next[i].size >= processSize) {
        const diff = next[i].size - processSize;
        if (diff < minDiff) {
          minDiff = diff;
          chosenIndex = i;
        }
      }
    }
  } else if (algorithm === "worst_fit") {
    let maxDiff = -1;
    for (let i = 0; i < n; i++) {
      if (next[i].is_free && next[i].size >= processSize) {
        const diff = next[i].size - processSize;
        if (diff > maxDiff) {
          maxDiff = diff;
          chosenIndex = i;
        }
      }
    }
  } else if (algorithm === "next_fit") {
    const start = n > 0 ? lastIndex % n : 0;
    for (let step = 0; step < n; step++) {
      const idx = (start + step) % n;
      if (next[idx].is_free && next[idx].size >= processSize) {
        chosenIndex = idx;
        break;
      }
    }
  }

  if (chosenIndex !== -1) {
    const target = next[chosenIndex];
    if (mode === "fixed") {
      target.id = processId;
      target.is_free = false;
      target.process_size = processSize;
      target.internal_frag = target.size - processSize;
      target.color = color;
    } else {
      const remaining = target.size - processSize;
      next[chosenIndex] = {
        id: processId,
        size: processSize,
        is_free: false,
        process_size: processSize,
        internal_frag: 0,
        color,
      };
      if (remaining > 0) {
        next.splice(chosenIndex + 1, 0, {
          id: null,
          size: remaining,
          is_free: true,
          process_size: 0,
          internal_frag: 0,
          color: null,
        });
      }
    }

    return {
      success: true,
      message: `Buku ${processId} (${processSize} MB) masuk menggunakan ${algorithm.replace("_", " ")}.`,
      external_fragmentation: false,
      last_index: chosenIndex,
      blocks: next,
    };
  }

  const totalFree = next
    .filter((b) => b.is_free)
    .reduce((sum, b) => sum + b.size, 0);
  const isExtFrag = totalFree >= processSize;

  return {
    success: false,
    message: isExtFrag
      ? `Fragmentasi Eksternal Terdeteksi! Total ruang kosong (${totalFree} MB) cukup, tapi terpecah.`
      : `Memori tidak cukup. Sisa ruang kosong hanya ${totalFree} MB.`,
    external_fragmentation: isExtFrag,
    last_index: lastIndex,
    blocks: next,
  };
}

export function deallocateProcess(blocks, processId, mode = "dynamic", autoCoalesce = true) {
  let next = blocks.map((b) => ({ ...b }));
  for (const block of next) {
    if (!block.is_free && block.id === processId) {
      block.id = null;
      block.is_free = true;
      block.process_size = 0;
      block.internal_frag = 0;
      block.color = null;
      break;
    }
  }
  if (mode === "dynamic" && autoCoalesce) {
    next = applyCoalescing(next);
  }
  return next;
}