const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');
const autoprefixer = require('autoprefixer');
const fs = require('fs');

console.log('Reading CSS...');
const css = fs.readFileSync('src/index.css', 'utf8');

console.log('Compiling CSS...');
postcss([tailwindcss, autoprefixer])
    .process(css, { from: 'src/index.css', to: 'dist/index.css' })
    .then(result => {
        console.log('Success!');
        fs.writeFileSync('/tmp/postcss_out.css', result.css);
    })
    .catch(err => {
        console.error('Error:', err);
    });
