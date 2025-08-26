import * as fs from 'fs';
import * as path from 'path';

// Function to extract JavaScript code from markdown files
async function extractCodeFromMarkdown(mdFilePath: string): Promise<string> {
    try {
        const content = fs.readFileSync(mdFilePath, 'utf8');
        const codeBlockRegex = /```js([\s\S]*?)```/;
        const match = content.match(codeBlockRegex);

        if (match && match[1]) {
            return match[1].trim();
        } else {
            throw new Error(`No JavaScript code block found in ${mdFilePath}`);
        }
    } catch (error) {
        console.error(`Error processing ${mdFilePath}:`, error);
        throw error;
    }
}

// Function to process all markdown spec files
async function processMarkdownSpecs() {
    const testsDir = path.join(__dirname, 'tests');
    const files = fs.readdirSync(testsDir);

    for (const file of files) {
        if (file.endsWith('.spec.md')) {
            const mdFilePath = path.join(testsDir, file);
            const tsFilePath = mdFilePath.replace('.spec.md', '.spec.ts');

            try {
                const code = await extractCodeFromMarkdown(mdFilePath);
                fs.writeFileSync(tsFilePath, code, 'utf8');
                console.log(`Successfully extracted code from ${file} to ${path.basename(tsFilePath)}`);
            } catch (error) {
                console.error(`Failed to process ${file}:`, error);
            }
        }
    }
}

// Run the function
processMarkdownSpecs()
    .then(() => console.log('All markdown specs processed successfully'))
    .catch(err => console.error('Error processing markdown specs:', err));
