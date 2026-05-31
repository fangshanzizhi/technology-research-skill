const fs = require('fs');
const content = fs.readFileSync('E:/Skills_Creator/technology_info_search/skill/pdf-reporter/test_v2.js', 'utf-8');
const match = content.match(/latex:\s*['"]([^'"]*)['"]/);
if (match) {
  console.log('File raw:', match[0]);
  console.log('Extracted:', match[1]);
  console.log('Length:', match[1].length);
  console.log('Char codes:', [...match[1]].map(c => c.charCodeAt(0)));
}
