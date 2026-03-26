# Task 2: Scratch Blocks Extension

## Overview
This task extends Scratch with three new operator blocks:
- **Square** – returns `n²` 
- **Square Root** – returns `√n` (returns `"Invalid Input"` for negatives)
- **Cube** – returns `n³` (bonus feature)

Since Scratch repos are large (200MB+), we do **not** commit the cloned repos. Instead this folder contains:
- `patches/` – the exact file modifications to apply
- `SETUP.md` – step-by-step instructions
- `demo/` – project notes and screenshot

---

## Quick Setup

```bash
# 1. Clone the three Scratch repos side-by-side
git clone https://github.com/scratchfoundation/scratch-gui
git clone https://github.com/scratchfoundation/scratch-vm
git clone https://github.com/scratchfoundation/scratch-blocks

# 2. Apply patches (see patches/ folder for exact file content)
# Copy the patched sections from:
#   patches/operators_blocks.js     → scratch-blocks/blocks_vertical/operators.js
#   patches/scratch3_operators.js   → scratch-vm/src/blocks/scratch3_operators.js

# 3. Link VM into GUI
cd scratch-vm && npm install && npm link
cd ../scratch-gui && npm install && npm link scratch-vm

# 4. Link Blocks into GUI  
cd ../scratch-blocks && npm install && npm run prepublish
cd ../scratch-gui && npm link scratch-blocks

# 5. Run the GUI
cd scratch-gui && npm start
# Open http://localhost:8601
```
