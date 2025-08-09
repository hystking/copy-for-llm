# Copy for LLM Chrome Extension

## Overview

A Chrome extension that copies web page text in a format suitable for LLMs using the getCleanHTML function.

## Usage

1. Select text on a web page
2. Right-click and choose "Copy for LLM"
3. Cleaned HTML will be copied to clipboard

## Development

### Package Extension

To create a distribution package:

```bash
npm run package
```

This will create a versioned zip file in the `dist/` directory containing all necessary extension files.

### Project Structure

- `manifest.json` - Extension manifest
- `background.js` - Service worker
- `content.js` - Content script
- `options.html` / `options.js` - Options page
- `get-clean-html.js` - Core HTML cleaning functionality
- `clean-node.js` - Node cleaning utilities
- `defaults.js` - Default configuration