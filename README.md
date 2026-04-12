<h1 align="center">Markdown to PDF CLI 📄🖨️</h1>

<p align="center">
  <b>A fast, beautiful, and lightweight CLI tool to convert Markdown files into styled PDFs.</b>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/github/license/gbvk312/markdown-to-pdf-cli?style=flat-square">
  <img alt="Node Version" src="https://img.shields.io/badge/node->=14-brightgreen?style=flat-square">
</p>

## Overview

Convert your `README.md`, documentation, notes, or essays into beautiful, print-ready PDF files straight from your terminal. 

Built using `markdown-it` for blazing-fast Markdown parsing and `puppeteer` to leverage modern Chromium rendering, ensuring your PDFs look exactly like beautiful web typography.

## Features

- **GitHub-flavor styled:** By default, outputs clean, readable PDFs formatted like standard GitHub readmes.
- **Syntax Highlighting ready:** Code blocks are beautifully formatted.
- **Fast:** Leverages Puppeteer's headless architecture for quick compilation.
- **No Configuration Needed:** Works right out of the box.

## Requirements

- Node.js >= 14
- NPM

## Installation

You can install it globally via npm:

```bash
npm install -g markdown-to-pdf-cli
```

Or just clone the repository and run it locally:

```bash
git clone https://github.com/gbvk312/markdown-to-pdf-cli.git
cd markdown-to-pdf-cli
npm install
npm link
```

## Usage

Basic usage:
```bash
md-to-pdf document.md
```
*This will generate `document.pdf` in the same directory.*

Specify a custom output path:
```bash
md-to-pdf my_notes.md -o /path/to/save/styled_notes.pdf
```

## Tests

To run the automated tests:
```bash
npm test
```

## Future Improvements
- [ ] Add Custom CSS file injection flag (`--css style.css`).
- [ ] Add Custom margins and paper size flags.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
