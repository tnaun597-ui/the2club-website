// Run from the website root. Optional argument is the extension checkout.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const catalog = JSON.parse(readFileSync('merchants.json','utf8'));
const extension = process.argv[2];
const hosts = new Set();
const files = new Map();
assert(catalog.length, 'At least one merchant is required');
for (const m of catalog) {
  for (const field of ['name','category','domain','logo','logoSource','affiliateLink','href','details']) {
    assert(typeof m[field] === 'string' && m[field].trim(), 'Missing merchant field '+field);
  }
  for (const host of [m.domain,...m.aliases]) {
    assert(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) && !hosts.has(host),host);
    hosts.add(host);
  }
  assert(Number.isFinite(m.cashbackRate) && m.cashbackRate>0 && m.cashbackRate<=100);
  assert(['fixed','up_to'].includes(m.rateType));
  const link = new URL(m.affiliateLink);
  const shop = new URL(m.href);
  assert(shop.protocol==='https:' && shop.hostname.replace(/^www\./,'')===m.domain && !shop.search);
  assert(link.protocol==='https:' && !link.username && !link.password && !link.hash);
  if (link.hostname==='www.awin1.com') {
    assert.equal(link.searchParams.get('awinmid'),String(m.advertiserId));
    assert.equal(link.searchParams.get('awinaffid'),'3125514');
  }
  assert(new URL(m.logoSource).protocol==='https:');
  assert(/^[a-z0-9-]+\.(png|jpg|jpeg)$/.test(m.logo));
  if (m.logoReady === false) {
    assert(m.active === false && m.cashbackEligible === false, "Missing artwork on live merchant");
    continue;
  }
  const bytes=readFileSync(join('public/merchants',m.logo));
  assert(bytes.length>0 && (m.logo.endsWith('.png') ? bytes.readUInt32BE(0)===0x89504e47 : bytes.readUInt16BE(0)===0xffd8));
  const [w,h]=m.logoSize;
  assert([w,h].every(n=>Number.isSafeInteger(n)&&n>0));
  const type=m.logo.endsWith('.png')?'png':'jpeg';
  const file=m.logo.replace(/\.[^.]+$/,'.svg');
  assert(!files.has(file),'Duplicate logo filename');
  files.set(file,`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><image width="${w}" height="${h}" xlink:href="data:image/${type};base64,${bytes.toString('base64')}"/></svg>\n`);
}
if (extension) {
  assert.deepEqual(catalog, JSON.parse(readFileSync(join(extension,"backend/merchants.json"),"utf8")), "Run the extension sync-stores script first");
  const dir=join(extension,'assets/merchant-logos');
  mkdirSync(dir,{recursive:true});
  for (const [name,svg] of files) writeFileSync(join(dir,name),svg);
  writeFileSync(join(extension,'content/merchants.js'),'const TPC_MERCHANTS = '+JSON.stringify(catalog,null,2)+';\n');
}
console.log('Verified merchant entries:',catalog.length);

