<h1 align="center">Markdown to PDF CLI 📄🖨️</h1>

<p align="center">
  <b>A premium, lightweight CLI tool to convert Markdown files into beautifully styled PDFs.</b>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/github/license/gbvk312/markdown-to-pdf-cli?style=for-the-badge&color=blue">
  <img alt="Node Version" src="https://img.shields.io/badge/node->=14-brightgreen?style=for-the-badge">
  <img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-orange.svg?style=for-the-badge">
</p>

---

## 🌟 Overview

Transform your `README.md`, technical documentation, or personal notes into professional, print-ready PDF files instantly. 

Leveraging `markdown-it` for high-speed parsing and `puppeteer` for Chromium-grade rendering, this tool ensures your documents maintain perfect typography and layout, exactly like a modern web page.

## 🚀 Features

- **Standard Styling**: Clean, readable PDF output matching GitHub's aesthetic.
- **Code Highlighting**: Full support for syntax highlighting in code blocks.
- **Zero-Config**: Works out of the box with sensible defaults.
- **Fast Rendering**: Uses Puppeteer's headless architecture for rapid generation.

## 🛠️ Installation

```bash
npm install -g markdown-to-pdf-cli
```

## 📖 Usage

```bash
# Generate document.pdf from document.md
md-to-pdf document.md

# Specify a custom output path
md-to-pdf my_notes.md -o ./exports/styled_notes.pdf
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
