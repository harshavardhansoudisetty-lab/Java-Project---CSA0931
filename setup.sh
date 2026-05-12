#!/bin/bash
# EduCore Setup Script for macOS/Linux
# This script installs npm dependencies and starts the development server

echo ""
echo "============================================"
echo "EduCore - Automated Setup"
echo "============================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo ""
    echo "Please install Node.js from: https://nodejs.org/"
    echo ""
    echo "Or use a package manager:"
    echo "  macOS (Homebrew): brew install node"
    echo "  Ubuntu/Debian:    sudo apt-get install nodejs npm"
    echo "  Fedora:           sudo dnf install nodejs npm"
    echo ""
    exit 1
fi

# Display Node and npm versions
echo "[OK] Node.js is installed:"
node --version
echo ""
echo "[OK] npm is installed:"
npm --version
echo ""

# Install dependencies
echo "Installing npm packages..."
echo ""
npm install

if [ $? -ne 0 ]; then
    echo "ERROR: npm install failed"
    exit 1
fi

echo ""
echo "============================================"
echo "Setup Complete!"
echo "============================================"
echo ""
echo "Available commands:"
echo "  npm start    - Start on http://localhost:8080"
echo "  npm run serve - Start with live reload"
echo "  npm run dev   - Start on http://localhost:3000"
echo ""
echo "To start the server, run:"
echo "  npm start"
echo ""
