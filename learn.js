import  fs, { mkdir }  from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = "this is how to write into a file using node js"

fs.writeFile('collins.pdf', text, (error) => {
    if (error) throw error;
    console.log('file created successfully');
    
}); 

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

mkdir(__dirname +  '/uploads/profile-pics', { recursive: true }, (err) => {
    if (err) return console.log('Error Found: ' + err);
    console.log('Directory created successfully');
})

mkdir(__dirname + '/docs', (err) => {
    if (err) return console.log('Error Here: ' + err);
    console.log('Directory created successfully');
})