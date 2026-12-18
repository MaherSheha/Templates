const fs = require('fs');

const content = fs.readFileSync('list.txt', 'utf8');

const items = [];
const regex = /<div class="title">([\s\S]*?)<\/div>\s*<div class="template">([\s\S]*?)<\/div>/g;
let match;

let idCounter = 1;

while ((match = regex.exec(content)) !== null) {
  const title = match[1].trim();
  const templateContent = match[2].trim();
  
  items.push({
    id: `g${idCounter++}`,
    category: 'Global',
    title: { ar: title, en: title },
    content: { ar: templateContent, en: templateContent },
    tags: ['template']
  });
}

const output = `import { Category, Template } from './types';\n\nexport const TEMPLATES: Template[] = ` + JSON.stringify(items, null, 2) + `;\n`;

fs.writeFileSync('constants.tsx', output);
console.log('Successfully generated constants.tsx with ' + items.length + ' items');

