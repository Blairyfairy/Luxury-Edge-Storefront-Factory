const openings=['Objects with lasting presence','A study in enduring form','Quietly distinctive by design'];
const closes=['Selected for material integrity and everyday relevance.','Created for considered rituals and lasting use.','A restrained edit for rooms, wardrobes, and routines.'];
function hash(s){return [...s].reduce((a,c)=>((a<<5)-a+c.charCodeAt(0))|0,0);}
export function generateBrandCopy(brand){const i=Math.abs(hash(brand.slug));return {hero:openings[i%openings.length],subhero:brand.positioning,collectionIntro:closes[i%closes.length],editorialTitle:`The ${brand.name} Edit`};}
