import type { Product, ProductPlace } from '../types/product';

export interface DiagnosisAnswers {
  residence: 'house' | 'apartment' | 'rental' | 'parents-home' | 'vacant-home';
  place: ProductPlace;
  power: 'available' | 'none' | 'unknown';
  wifi: 'available' | 'none' | 'unknown';
  drilling: 'yes' | 'no' | 'unknown';
  budget: number;
}

export interface DiagnosisResult {
  score: number;
  priorities: Array<{ title: string; level: 'high' | 'medium' | 'low'; reason: string }>;
  recommendedProductIds: string[];
}

const residenceLabels: Record<DiagnosisAnswers['residence'], string> = {
  house: '戸建て', apartment: 'マンション', rental: '賃貸', 'parents-home': '実家', 'vacant-home': '空き家'
};

const placeLabels: Record<ProductPlace, string> = {
  entrance: '玄関', window: '窓', parking: '駐車場', garden: '庭', backdoor: '勝手口', indoor: '室内'
};

const actions: Record<ProductPlace,[string,string,string]> = {
  entrance:['玄関の鍵とドアの形を確認','鍵をかけた状態で、室内側のつまみとドア枠の間隔を測っておきましょう。','後付けの鍵は、つまみの形状と回す向きを照合します。'],
  window:['窓の鍵とすき間を確認','窓を閉めて鍵をかけ、サッシのすき間を測りましょう。補助錠を選ぶときに使えます。','窓枠に合う補助錠を探し、開閉にも気づきたい場合はセンサーを検討しましょう。'],
  parking:['駐車位置から見える範囲を確認','車を停めた状態で、夜に運転席の周りや出入口がどの程度見えるか確認しましょう。','照明やカメラは車体で隠れない位置を選び、隣家への光や映り込みを確認します。'],
  garden:['夜の庭の暗がりを確認','室内から庭を見渡し、植木や物置で見えにくい場所を確かめましょう。','照明の検知範囲と、日中にソーラーパネルに日が当たる時間を確認します。'],
  backdoor:['勝手口の施錠と足元を確認','ドアの鍵を確認し、夜に足元や出入口が見えにくい場所を探しましょう。','開閉を知りたいならセンサー、暗がりが気になるなら照明から検討しましょう。'],
  indoor:['見守る範囲を家族と相談','見守りたい部屋と時間帯を決め、撮影してよい範囲を家族と確認しましょう。','映像を残す必要がなければ、人の動きを知らせるセンサーも候補です。']
};
const homes = {
  house:'配線の通り道や、取り付け面の材質を確認しましょう。',
  rental:'貼り付け式でも原状回復できるか、契約内容を確認しましょう。',
  apartment:'窓や玄関ドアなどの共用部分に関する管理規約を確認しましょう。',
  'parents-home':'ご家族と、電池の交換や通知の確認を担当する人を決めましょう。',
  'vacant-home':'電池切れや通信切断が起きたとき、現地を確認できる人を決めましょう。'
};
type Offers = Record<string,{price?:number;name?:string}>;
export function diagnoseSecurity(a:DiagnosisAnswers, products:Product[], offers?:Offers):DiagnosisResult {
  const ranked = products.filter(p=>{
    if(!p.places.includes(a.place)) return false;
    if(a.drilling==='no' && !p.installation.noDrilling) return false;
    if(a.wifi==='none' && p.connectivity.wifiRequired && !p.connectivity.lteSupported) return false;
    if(a.power==='none' && !(p.power.battery || p.power.solar || p.category==='window-lock')) return false;
    const item=offers?.[p.id];
    if(offers && !(Number(item?.price)>0)) return false;
    const title=item?.name?.normalize('NFKC') || '';
    if(/カメラ用ソーラーパネル|カメラ取付金具|交換用電池|CR123A.*電池|本体別売/.test(title)) return false;
    if(p.id==='sesame-5' && /セサミ\s*6|sesame\s*6/i.test(title)) return false;
    return !a.budget || (item?.price ?? p.priceBand?.min ?? 0)<=a.budget;
  });
  const rank=(p:Product)=>p.score + (p.targetUsers.includes(residenceLabels[a.residence])?10:0)
    + (a.drilling==='unknown' && p.installation.noDrilling?6:0)
    + (a.power==='unknown' && !p.power.ac?6:0)
    + (a.wifi==='unknown' && !p.connectivity.wifiRequired?6:0)
    + (a.place==='window' && p.category==='window-lock'?15:0);
  ranked.sort((l,r)=>rank(r)-rank(l));
  // Show different approaches before adding similar models.
  const first=ranked.filter((p,i)=>ranked.findIndex(q=>q.category===p.category)===i);
  const [title,reason,next]=actions[a.place];
  const checks=[
    a.power==='unknown' && 'コンセントの位置',
    a.wifi==='unknown' && 'Wi-Fiの届く範囲',
    a.drilling==='unknown' && '穴あけの可否'
  ].filter(Boolean);
  return {
    score: Math.round((3-checks.length)*100/3),
    priorities:[
      {title,reason,level:'high'},
      {title:placeLabels[a.place]+'での選び方',reason:next,level:'medium'},
      {title:residenceLabels[a.residence]+'での注意点',reason:homes[a.residence]+(checks.length?' 先に'+checks.join('・')+'を確認してください。':''),level:'low'}
    ],
    recommendedProductIds:[...new Set([...first,...ranked])].slice(0,3).map(p=>p.id)
  };
}
