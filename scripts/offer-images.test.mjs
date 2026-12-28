import {it,expect} from 'vitest';
import {resolveOffers,imageState,sameProduct,distinctModel} from './offer-images.mjs';
const source={name:'RITEX 12W2灯 LED-AC2030',brand:'ムサシ',category:'light',itemCode:'a:1',shopCode:'a',imageUrl:'https://thumbnail.image.rakuten.co.jp/a.jpg?_ex=128x128'};
const alt={...source,itemCode:'b:2',shopCode:'b',affiliateUrl:'https://example.org',price:1200,imageUrl:'https://thumbnail.image.rakuten.co.jp/b.jpg'};
it('changes seller, photo, link and price together',async()=>{
 const report=await resolveOffers([source],async()=>[alt],async row=>row===alt);
 expect(report.result).toEqual([alt]);
 expect(report.replacements[0].model).toBe('LED-AC2030');
});
it('rejects other models, parts, bundles, other brands and sellers already used',async()=>{
 for(const name of ['LED-AC2030S 2灯','LED-AC2030 3灯','LED-AC2030 2灯 交換用','LED-AC2030 2灯 2台','LED-AC2030']) expect(sameProduct(source,{...alt,name})).toBe(false);
 expect(sameProduct(source,{...alt,brand:'other'})).toBe(false);
 expect(distinctModel('AC2030 AC3045')).toBe('');
 expect((await resolveOffers([source,alt],async()=>[alt],async r=>r===alt)).result).toEqual([alt]);
});
it('hides definitive failures and rechecks original pool',async()=>{
 const pool=[source];
 expect((await resolveOffers(pool,async()=>[alt],async()=>false)).hidden).toEqual(['a:1']);
 expect((await resolveOffers(pool,async()=>[],async()=>true)).result).toEqual(pool);
});
it('tests both sizes and distinguishes outages',async()=>{
 const fail=status=>new Response(null,{status});
 expect(await imageState(source,async()=>fail(404))).toBe(false);
 expect(await imageState(source,async()=>fail(503))).toBe(null);
 expect(await imageState(source,async url=>url.includes('128x128')?new Response(new Uint8Array([255,216,255]),{headers:{'Content-Type':'image/jpeg'}}):fail(404))).toBe(true);
 await expect(resolveOffers(Array(12).fill(source),async()=>[],async()=>null)).rejects.toThrow();
});
