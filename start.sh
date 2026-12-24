#!/usr/bin/env bash
# Menu Digital — launcher (Linux / macOS)
cd "$(dirname "$0")"
echo "🦉  Menu Digital · Búho Labs"
if command -v xdg-open >/dev/null 2>&1; then xdg-open "index.html" >/dev/null 2>&1 &
elif command -v open >/dev/null 2>&1; then open "index.html"
else echo "   Open this file: $(pwd)/index.html"; fi
echo "   ✓ Listo."
