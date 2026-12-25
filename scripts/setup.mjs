import fs from 'node:fs/promises';
for(const dir of ['dist']) await fs.mkdir(dir,{recursive:true});
console.log('Setup complete. No dependencies or API keys required.');
