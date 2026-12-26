const modules = [
  './at-rule',
  './comment',
  './container',
  './css-syntax-error',
  './declaration',
  './document',
  './fromJSON',
  './input',
  './lazy-result',
  './list',
  './node',
  './parse',
  './processor',
  './result.js',
  './root',
  './rule',
  './stringify',
  './warning'
];

for (const mod of modules) {
  console.log('Requiring:', mod);
  require('./node_modules/postcss/lib/' + mod);
  console.log('Loaded:', mod);
}
console.log('All loaded successfully!');
