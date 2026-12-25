import fs from 'node:fs/promises';import path from 'node:path';
const brands=(await fs.readdir('brands')).filter(f=>f.endsWith('.json'));let errors=[];
for(const f of brands){const b=JSON.parse(await fs.readFile(path.join('brands',f),'utf8'));for(const key of ['name','slug','domain','positioning','theme','seo'])if(!b[key])errors.push(`${f}: missing ${key}`);}
const products=JSON.parse(await fs.readFile('catalog/products.json','utf8'));for(const p of products)for(const key of ['id','slug','name','price','description','sku'])if(p[key]===undefined)errors.push(`${p.id||'product'}: missing ${key}`);
if(errors.length){console.error(errors.join('\n'));process.exit(1)}console.log(`Validated ${brands.length} brand(s), ${products.length} products.`);
