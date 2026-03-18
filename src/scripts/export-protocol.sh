#!/bin/bash
# DreamStack Export Protocol
# Generates a clean tactical archive of the Forge OS architecture.

PROJECT_NAME="dreamstack-forge-os"
TIMESTAMP=$(date +%Y%m%d%H%M%S)
ZIP_FILE="${PROJECT_NAME}-${TIMESTAMP}.zip"

echo "--- INITIALIZING ARCHIVE PROTOCOL ---"

# Check for zip utility
if ! command -v zip &> /dev/null
then
    echo "Error: 'zip' command not found. Please install zip or compress the folder manually."
    exit 1
fi

# Create archive excluding redundant nodes
zip -r "$ZIP_FILE" . \
    -x "*.git*" \
    -x "node_modules/*" \
    -x ".next/*" \
    -x ".vercel/*" \
    -x ".firebase/*" \
    -x "*.log" \
    -x ".env.local" \
    -x ".DS_Store" \
    -x "src/scripts/export-protocol.sh"

echo "--- ARCHIVE ESTABLISHED: $ZIP_FILE ---"
echo "Mission accomplished. Your command center is ready for off-grid deployment."
