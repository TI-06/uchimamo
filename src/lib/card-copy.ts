// Only extract claims present in the listing. Keep the complete seller title in the viewer.
export function cardCopy(name:string,brand:string){
  const text=name.normalize('NFKC').replace(/\s+/g,' ').trim();
  const model=text.match(/\b(?:[A-Z]{1,6}-[A-Z0-9-]*\d[A-Z0-9-]*|[A-Z]{1,5}\d{3,}[A-Z0-9]*)\b/)?.[0] ?? '';
  const features = Array.from(new Set(Array.from(text.matchAll(/360度自動追跡|IP\d{2}|Wi-Fi|コンセント式|白色LED|防水仕様|ブロンズ|乾電池式|ソーラー充電|人感センサー|充電式|電池式/gi))
    .filter(m=>!/(不要|非対応|なし|ではない)/.test(text.slice((m.index??0)+m[0].length).trim().slice(0,5)))
    .map(m=>m[0]))).slice(0,3);
  const plain=text.replace(/【[^】]*】/g,' ');
  const cleaned=(model?plain.replaceAll(model,' '):plain).replace(/\s+/g,' ').trim();
  const short=cleaned.toLowerCase().startsWith(brand.toLowerCase()) ? cleaned.slice(brand.length).trim() : cleaned;
  const title=text.match(/屋外パンチルトカメラ\s*\d+MP|サッシロック\s*スリム|センサーライト\s*\d+灯/)?.[0];
  const count=text.match(/\d+個入り/)?.[0];
  const label=title ? [title.includes('センサーライト')&&text.includes('屋外')?'屋外用':'',title].join('')+(count?' '+count:'') : short||cleaned||text;
  return {label,features,model};
}
