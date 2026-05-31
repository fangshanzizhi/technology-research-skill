const s = '\\alpha';
console.log('string:', s);
console.log('length:', s.length);
console.log('JSON:', JSON.stringify(s));
for (let i = 0; i < s.length; i++) {
  console.log(`  [${i}] = ${JSON.stringify(s[i])} (code ${s.charCodeAt(i)})`);
}
