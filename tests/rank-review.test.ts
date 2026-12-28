import {test,expect} from 'vitest';
import {opportunities} from '../scripts/rank-review.mjs';
const now=Date.parse('2026-12-28');
const row={page:'https://uchimamo.pages.dev/learn/a/',updatedAt:'2026-09-01',current:{position:14,impressions:200,clicks:3}};
test('skip insufficient data and recent edits',()=>{
 expect(opportunities([{...row,updatedAt:'2026-12-20'},{...row,current:null},{...row,page:'https://example.com/learn/a/'},{...row,current:{...row.current,impressions:99}}],now)).toEqual([]);
});
test('prioritize losses, low CTR and near first page',()=>{
 expect(opportunities([row,{...row,current:{...row.current,position:7}},{...row,previous:{position:5,impressions:240,clicks:18}}],now).map(x=>x.action)).toEqual(['recover','snippet','coverage']);
});
