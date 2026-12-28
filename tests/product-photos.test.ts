import {expect,test} from 'vitest';
import {displayImage,marketFeed,publishableCache} from '../scripts/market-feed.mjs';
import {cardCopy} from '../src/lib/card-copy';

const base='https://thumbnail.image.rakuten.co.jp/@0_mall/demo/cabinet/new.jpg';
const now=Date.parse('2026-12-28T02:00:00Z');
const row={itemCode:'demo:1',imageUrl:base+'?_ex=128x128',price:100,affiliateUrl:'https://example.org/',lastSeenAt:new Date(now).toISOString(),fetchedAt:new Date(now).toISOString()};
test('new items receive the same image upgrade in both feeds without altering stored data',()=>{
 const auto=marketFeed([row],now)[0];
 const edited=publishableCache({demo:row},{skipped:[],errors:[]},now).demo;
 for(const item of [auto,edited]){
  expect(item.imageUrl).toBe(base+'?_ex=600x600');
  expect(item.originalImageUrl).toBe(row.imageUrl);
  expect(item.affiliateUrl).toBe(row.affiliateUrl);
  expect(displayImage(item)).toEqual(item);
 }
 expect(row.imageUrl).toContain('128x128');
});
test('only known thumbnails are upgraded and unrelated parameters are preserved',()=>{
 for(const item of [{},{imageUrl:'https://other.example/file?_ex=128x128'},{imageUrl:base+'?_ex=900x900'}])
  expect(displayImage(item)).toEqual(item);
 expect(displayImage({imageUrl:base+'?foo=bar&_ex=64x64'}).imageUrl).toBe(base+'?foo=bar&_ex=600x600');
});
test('seller data is shortened without inventing features',()=>{
 expect(cardCopy('SwitchBot 屋外パンチルトカメラ 5MP W9202100 防犯 IP66 Wi-Fi','SwitchBot')).toEqual({label:'屋外パンチルトカメラ 5MP',features:['IP66','Wi-Fi'],model:'W9202100'});
 expect(cardCopy('ノムラテック サッシロック スリム N-1115 4個入り','ノムラテック').label).toBe('サッシロック スリム 4個入り');
 expect(cardCopy('ELPA センサーライト 3灯 屋外 ESL-ST1203AC','ELPA').model).toBe('ESL-ST1203AC');
 expect(cardCopy('センサー Wi-Fi不要','ブランド').features).toEqual([]);
});
