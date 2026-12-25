import fs from 'node:fs/promises';import path from 'node:path';
async function walk(d){let out=[];for(const e of await fs.readdir(d,{withFileTypes:true})){const p=path.join(d,e.name);out.push(...(e.isDirectory()?await walk(p):[p]));}return out}
const files=(await walk('dist')).filter(f=>f.endsWith('.html'));let fail=[];
for(const f of files){const h=await fs.readFile(f,'utf8');for(const needle of ['<title>','meta name="description"','rel="canonical"'])if(!h.includes(needle))fail.push(`${f}: missing ${needle}`);if(f.includes('/products/')&&!h.includes('application/ld+json'))fail.push(`${f}: missing Product JSON-LD`)}
if(fail.length){console.error(fail.join('\n'));process.exit(1)}console.log(`SEO audit passed for ${files.length} HTML files.`);
