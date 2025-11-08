#!/bin/bash
# Deploy script for micro:bit projects

PROJECT=$1

if [ -z "$PROJECT" ]; then
    echo "Usage: ./deploy.sh [robot-code|robot-remote|button-id]"
    exit 1
fi

# Build first
./build.sh "$PROJECT"
if [ $? -ne 0 ]; then
    exit 1
fi

# Find micro:bit mount point
MICROBIT_PATH="/Volumes/MICROBIT"

if [ ! -d "$MICROBIT_PATH" ]; then
    echo "✗ micro:bit not found at $MICROBIT_PATH"
    echo "  Please plug in your micro:bit and wait for it to mount"
    exit 1
fi

echo "Deploying to micro:bit..."
cp "$PROJECT.hex" "$MICROBIT_PATH/"

if [ $? -eq 0 ]; then
    echo "✓ Deployed successfully!"
    echo "  The micro:bit LED should flash while programming"
else
    echo "✗ Deploy failed"
    exit 1
fi
