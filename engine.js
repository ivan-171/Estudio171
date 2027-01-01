(function(root,factory){if(typeof module==='object')module.exports=factory();else root.Studio=factory()})(globalThis,function(){
'use strict';function normalize(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function filter(items,opts={}){let q=normalize(opts.query);return items.filter(i=>(!q||normalize([i.name,i.desc,i.genre,i.id].join(' ')).includes(q))&&(!opts.genre||i.genre===opts.genre)&&(!opts.status||i.status===opts.status)&&(!opts.favoritesOnly||(opts.favorites||[]).includes(i.id))).sort((a,b)=>opts.sort==='az'?a.name.localeCompare(b.name,'es'):b.pushed.localeCompare(a.pushed)||a.name.localeCompare(b.name,'es'))}
function validate(items){return Array.isArray(items)&&new Set(items.map(x=>x.id)).size===items.length&&items.every(x=>typeof x.name==='string'&&/^https:\/\/ivan-171\.github\.io\/[A-Za-z0-9_-]+\/$/.test(x.url)&&/^https:\/\/github\.com\/ivan-171\/[A-Za-z0-9_-]+$/.test(x.repo)&&typeof x.pushed==='string'&&x.id!=='el-diario-de-las-nubes')}
return{filter,validate,normalize}
});
