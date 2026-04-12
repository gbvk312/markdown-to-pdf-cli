#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { program } = require('commander');
const markdownIt = require('markdown-it');
const puppeteer = require('puppeteer');

const md = new markdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

const defaultCss = `
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.6;
    color: #333;
    max-width: 800px;
    margin: 0 auto;
    padding: 2em;
  }
  h1, h2, h3, h4, h5, h6 {
    color: #111;
    margin-top: 1.5em;
    margin-bottom: 0.5em;
  }
  h1 { border-bottom: 2px solid #eaecef; padding-bottom: 0.3em; }
  h2 { border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
  code {
    font-family: SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
    background-color: #f6f8fa;
    padding: 0.2em 0.4em;
    border-radius: 3px;
    font-size: 85%;
  }
  pre {
    background-color: #f6f8fa;
    padding: 16px;
    overflow: auto;
    border-radius: 3px;
  }
  pre code {
    background-color: transparent;
    padding: 0;
  }
  blockquote {
    padding: 0 1em;
    color: #6a737d;
    border-left: 0.25em solid #dfe2e5;
    margin: 0 0 16px 0;
  }
  table { border-collapse: collapse; width: 100%; margin-bottom: 16px; }
  th, td { padding: 6px 13px; border: 1px solid #dfe2e5; }
  tr:nth-child(2n) { background-color: #f6f8fa; }
  img { max-width: 100%; box-sizing: content-box; }
`;

program
  .version('1.0.0')
  .description('Convert Markdown files to beautifully styled PDFs.')
  .argument('<input>', 'Input markdown file')
  .option('-o, --output <string>', 'Output PDF file path')
  .action(async (input, options) => {
    try {
      const inputPath = path.resolve(process.cwd(), input);
      if (!fs.existsSync(inputPath)) {
        console.error(`Error: File ${input} not found.`);
        process.exit(1);
      }

      const fileContent = fs.readFileSync(inputPath, 'utf8');
      const htmlContent = md.render(fileContent);

      const fullHtml = \`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>\${defaultCss}</style>
        </head>
        <body>
          \${htmlContent}
        </body>
        </html>
      \`;

      let outputPath = options.output;
      if (!outputPath) {
        const parsedPath = path.parse(inputPath);
        outputPath = path.join(parsedPath.dir, \`\${parsedPath.name}.pdf\`);
      } else {
        outputPath = path.resolve(process.cwd(), options.output);
      }

      console.log('Generating PDF, please wait...');

      const browser = await puppeteer.launch({ headless: 'new' });
      const page = await browser.newPage();
      
      await page.setContent(fullHtml, { waitUntil: 'networkidle0' });
      await page.emulateMediaType('screen');
      
      await page.pdf({
        path: outputPath,
        format: 'A4',
        printBackground: true,
        margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' }
      });

      await browser.close();
      console.log(\`✅ PDF successfully generated at: \${outputPath}\`);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      process.exit(1);
    }
  });

program.parse(process.argv);
