#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Installing npm dependencies for frontend..."
(
  cd "$SCRIPT_DIR"
  npm install

  echo "Starting Vite dev server (http://localhost:5173)..."
  npm run dev -- --host
)
