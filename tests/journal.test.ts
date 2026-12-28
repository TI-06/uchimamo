import {test,expect} from 'vitest';
import {guides} from '../src/data/guides';
import {seoArticles} from '../src/data/seo-articles';
test('unique article names, stable dates and valid related links',()=>{
 const all=[...guides,...seoArticles];
 const slugs=new Set(all.map(a=>a.slug));
 expect(slugs.size).toBe(all.length);
 expect(new Set(all.map(a=>a.title)).size).toBe(all.length);
 for(const a of seoArticles){
   for(const link of a.related??[]) expect(slugs.has(link)&&link!==a.slug).toBe(true);
   expect(a.updatedAt>=(a.publishedAt??a.updatedAt)).toBe(true);
 }
});
