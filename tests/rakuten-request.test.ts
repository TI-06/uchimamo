import {test,expect} from 'vitest';
import {request} from '../scripts/rakuten-request.mjs';
test('back off on HTTP 429 and recover', async()=>{
 const statuses=[429,429,200], delays:number[]=[];
 const result=await request(async()=>({status:statuses.shift()}),'',{},(ms:number)=>delays.push(ms));
 expect(delays).toEqual([3000,6000]);
 expect(result.status).toBe(200);
});
test('bound retries and skip authentication failures',async()=>{
 for(const status of [403,429]){
   let calls=0;
   await request(async()=>{calls++;return {status}},'',{},()=>{});
   expect(calls).toBe(status===403?1:4);
 }
});
