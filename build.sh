#!/bin/bash
# Build script for micro:bit projects

PROJECT=$1

if [ -z "$PROJECT" ]; then
    echo "Usage: ./build.sh [robot-code|robot-remote|button-id]"
    exit 1
fi

if [ ! -d "$PROJECT" ]; then
    echo "Error: Project '$PROJECT' not found"
    exit 1
fi

echo "Building $PROJECT..."
cd "$PROJECT"

# Build the project
pxt build

if [ $? -eq 0 ]; then
    echo "✓ Build successful!"
    echo "Output: $PROJECT/built/binary.hex"

    # Copy to parent directory with project name
    cp built/binary.hex "../$PROJECT.hex"
    echo "✓ Copied to $PROJECT.hex"
else
    echo "✗ Build failed"
    exit 1
fi
