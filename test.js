const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const testMd = path.join(__dirname, 'temp_test_file.md');
const testPdf = path.join(__dirname, 'temp_test_file.pdf');

try {
  // 1. Create a dummy test file
  console.log('Creating test Markdown file...');
  fs.writeFileSync(testMd, '# Hello World\\n\\nThis is a **test** document for `markdown-to-pdf-cli`.');

  // 2. Run the CLI
  console.log('Generating PDF...');
  execSync(\`node index.js \${testMd}\`, { stdio: 'inherit' });

  // 3. Verify PDF exists and has size
  if (!fs.existsSync(testPdf)) {
    throw new Error('PDF file was not created.');
  }

  const stat = fs.statSync(testPdf);
  if (stat.size < 100) {
    throw new Error('PDF file is too small, likely empty.');
  }

  console.log('✅ Test passed successfully!');
} catch (err) {
  console.error('❌ Test failed:', err.message);
  process.exit(1);
} finally {
  // Cleanup
  if (fs.existsSync(testMd)) fs.unlinkSync(testMd);
  if (fs.existsSync(testPdf)) fs.unlinkSync(testPdf);
}
