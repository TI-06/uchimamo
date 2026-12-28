import { expect, test } from 'vitest';
import { highlights, marketFeed, publishableCache } from '../scripts/market-feed.mjs';
import { applyPublicationRoutes } from '../scripts/discover-rakuten.mjs';
const date = '2026-12-28T01:00:00Z';
const now = Date.parse(date);
const row = {price:123, imageUrl:'image', affiliateUrl:'link', itemCode:'shop:1', lastSeenAt:date, discoveredAt:date, category:'camera'};
test('suppress errors, mismatches and expired prices',()=>{
 const valid = {price:50,fetchedAt:date};
 const cache = {valid,skipped:valid,error:valid,expired:{...valid,fetchedAt:'2026-12-26T01:00:00Z'}};
 expect(publishableCache(cache,{skipped:['skipped'],errors:[{productId:'error'}]},now)).toEqual({valid});
});
test('most recent check first, expired or invalid offers hidden',()=>{
 const older={...row,lastSeenAt:'2026-12-27T00:00:00Z'};
 expect(marketFeed([older,row,{...row,price:0},{...row,lastSeenAt:'invalid'},{...row,lastSeenAt:'2026-12-20T00:00:00Z'}],now)).toEqual([row,older]);
});
test('one highlight per category, maximum three',()=>{
 expect(highlights([row,row,{category:'sensor'},{category:'light'},{category:'other'}])).toEqual([row,{category:'sensor'},{category:'light'}]);
});
test('new eligible products published, ambiguous ones held',()=>{
 const candidate={...row,status:'candidate',coreEligible:true};
 expect(applyPublicationRoutes([candidate,{...candidate,coreEligible:false}],new Map(),date).map(r=>r.status)).toEqual(['published','candidate']);
});
