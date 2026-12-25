import fs from 'node:fs/promises';
import path from 'node:path';
export const root = path.resolve(import.meta.dirname, '../..');
export const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money = (n,c='USD',l='en-US') => new Intl.NumberFormat(l,{style:'currency',currency:c}).format(n);
export async function readJSON(rel){return JSON.parse(await fs.readFile(path.join(root,rel),'utf8'));}
export async function write(rel,data){const p=path.join(root,rel);await fs.mkdir(path.dirname(p),{recursive:true});await fs.writeFile(p,data);}
export async function clean(rel){await fs.rm(path.join(root,rel),{recursive:true,force:true});}
export const urlJoin=(...parts)=>parts.join('/').replace(/([^:]\/)\/+/g,'$1');
