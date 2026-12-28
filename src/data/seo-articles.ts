export interface SeoArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoArticleSource {
  label: string;
  url: string;
}

export interface SeoArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  readMinutes: number;
  updatedAt: string;
  publishedAt?: string;
  related?: string[];
  conclusion: string;
  sections: SeoArticleSection[];
  source: SeoArticleSource;
  productQuery?: string;
  securitySlug?: string;
}

const npaStats: SeoArticleSource = {
  label: '警察庁「住まいる防犯110番／データで見る侵入犯罪」',
  url: 'https://www.npa.go.jp/safetylife/seianki26/theme_a/a_b_1_main.html'
};

const npaRoutes: SeoArticleSource = {
  label: '警察庁「住まいる防犯110番／手口で見る侵入犯罪」',
  url: 'https://www.npa.go.jp/safetylife/seianki26/theme_a/a_d_1_main.html'
};

const npaParts: SeoArticleSource = {
  label: '警察庁「防犯性能の高い建物部品」',
  url: 'https://www.npa.go.jp/safetylife/seianki26/theme_b/b_d_4_main.html'
};

const npaAction: SeoArticleSource = {
  label: '警察庁「自主防犯行動の促進」',
  url: 'https://www.npa.go.jp/safetylife/seianki26/theme_b/b_e_1_main.html'
};

const originals: SeoArticle[] = [
  {
    slug: 'home-security-before-travel',
    title: '帰省や旅行で家を空ける前に｜留守中の防犯チェックリスト',
    category: '留守中の防犯',
    description: '出発前夜に確認する配達予定、当日の戸締まり、家族での最終確認。帰省や旅行の準備に合わせて、留守中の防犯対策をまとめました。',
    conclusion: '配達の変更は前日までに。出発当日は最後に家を出る人が、窓から玄関まで一周して鍵を確認します。',
    readMinutes: 2,
    updatedAt: '2026-12-28',
    productQuery: 'place=window',
    securitySlug: 'window-security',
    source: { label:'警察庁「住まいる防犯110番」',url:'https://www.npa.go.jp/safetylife/seianki26/theme_a/a_e_1_main.html' },
    sections: [
      {heading:'前日までに、玄関先に届くものを確認', paragraphs:[
        '旅行の予約は済んでいても、定期便の到着日は忘れがちです。家族それぞれの注文履歴を開き、帰宅までに届く荷物を確認しましょう。',
        '警察庁は、郵便受けにたまった新聞や手紙が留守を示す手がかりになると説明しています。新聞の一時停止は、販売店に早めに相談してください。'
      ], bullets:['新聞の配達を止める日と再開日を確認した','定期便と置き配の予定を見直した','出発前に郵便受けを空にする人を決めた']},
      {heading:'当日は、最後に使った窓から回る', paragraphs:[
        'たとえば出発の朝に洗濯物を取り込んだなら、最初に見るのはベランダの窓です。前夜に鍵をかけていても、朝の家事で開け直していることがあります。',
        '玄関に戻るまでの順番を家に合わせて決めます。リビングから洗面所、浴室、勝手口、玄関と一筆書きにすると、家族に頼むときも伝えやすくなります。'
      ], bullets:['ベランダと各部屋の窓を施錠した','浴室やトイレの小窓を確認した','勝手口と玄関の鍵を確認した']},
      {heading:'家族が別々に出る日は、最後の人に引き継ぐ', paragraphs:[
        '「窓は確認済み。駐車場に荷物を運んだので、勝手口だけもう一度お願い」と、確認が残った場所を具体的に伝えます。',
        '確認中に閉まりにくい窓が見つかったら、場所と状態をメモしておきましょう。賃貸なら管理会社に相談し、修理が必要かを確かめてから補助錠を検討します。'
      ]},
      {heading:'帰宅してから、止めていた配達を確認', paragraphs:['出発前に控えた予定と照らし合わせ、新聞や定期便がいつ再開するかを確認します。郵便物の保管を依頼した場合は、帰宅当日に届くとは限りません。不在届の期間と配達予定を確認しましょう。']}
    ]
  },
  {
    slug: 'security-camera-sd-card-no-subscription',
    title: '月額なし・SDカード録画の防犯カメラは使える？選ぶ前の5つの確認点',
    description: '月額料金をかけずSDカードへ録画する家庭用防犯カメラについて、保存期間、盗難時の弱点、遠隔確認、上書き録画、停電時の注意点を整理します。',
    category: '月額なし',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '月額なしを優先するならSDカード録画は有力ですが、カードごと持ち去られる可能性と録画容量を確認し、必要なら通知機能や別保存先を組み合わせます。',
    productQuery: 'condition=no-monthly-fee',
    securitySlug: 'no-monthly-fee-camera',
    source: npaAction,
    sections: [
      { heading: '月額なしでも「録画できる時間」は有限', paragraphs: ['SDカード録画はクラウド契約が不要な製品が多く、固定費を抑えやすい方法です。ただし容量を使い切ると古い映像から上書きされる機種が多いため、解像度・検知回数・常時録画かイベント録画かで保存日数が変わります。'], bullets: ['対応する最大SD容量', '常時録画と動体検知録画の違い', '古い映像の上書き方式'] },
      { heading: '本体やSDカードを持ち去られた場合を考える', paragraphs: ['カメラ本体にだけ録画する構成では、本体ごと壊されたり持ち去られたりすると映像を確認できない可能性があります。重要な場所では、スマートフォン通知やネットワーク上の別保存先を併用できるか確認します。'] },
      { heading: '遠隔確認には通信環境が必要', paragraphs: ['月額なしとWi-Fi不要は同じ意味ではありません。SDカードへ無料で録画できても、外出先からライブ映像や通知を確認するにはWi-Fi等の通信が必要な機種があります。'] },
      { heading: '録画が止まっていないか定期確認する', paragraphs: ['SDカードの劣化、容量エラー、電源断などで録画が止まることがあります。アプリ上で録画状態を確認できる製品や、異常通知がある製品は維持管理しやすくなります。'] },
      { heading: '月額だけでなく総コストで比較する', paragraphs: ['本体価格、SDカード交換、バッテリー交換、必要なハブや中継器まで含めて比べます。月額0円でも周辺機器が必要な場合があるため、導入時と1〜2年後の費用を分けて考えると選びやすくなります。'] }
    ]
  },
  {
    slug: 'security-camera-cloud-vs-sd',
    title: '防犯カメラはクラウドとSDカードどっち？家庭用の保存方式を比較',
    description: '家庭用防犯カメラの録画保存をクラウドとSDカードで比較し、月額、映像保全、通信障害、確認方法から選び方を整理します。',
    category: '録画方式',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '費用を抑えるならSDカード、機器破損後も映像を残したいならクラウドが有利です。重要度の高い場所では両方に対応する機種が扱いやすくなります。',
    productQuery: 'category=camera',
    source: npaAction,
    sections: [
      { heading: 'SDカードは低コスト、クラウドは映像保全に強い', paragraphs: ['SDカードは本体側へ保存するため月額を抑えやすく、クラウドはネットワーク経由で外部へ保存するため、本体が故障した場合にも映像が残る可能性があります。'] },
      { heading: 'クラウドは通信が切れると保存条件が変わる', paragraphs: ['インターネット接続が不安定な場所では、クラウドへのアップロードが止まる可能性があります。通信断中に本体へ一時保存できるか、復旧後に同期されるかを確認します。'] },
      { heading: '家族で映像を見るなら共有機能も確認', paragraphs: ['アプリで家族へ権限を分けられるか、複数端末から同時確認できるかは日常運用に影響します。録画方式だけでなく、誰が確認するかも先に決めます。'] },
      { heading: '保存期間と解約後の扱いを見る', paragraphs: ['クラウドはプランごとに保存日数が異なり、解約すると過去映像へアクセスできなくなる場合があります。必要な保存期間を決めてから料金を比較します。'] },
      { heading: '重要箇所は二重保存も候補', paragraphs: ['玄関や駐車場など記録を残したい場所では、SDカードとクラウドの両方へ保存できる製品を選ぶと、一方の障害を補いやすくなります。'] }
    ]
  },
  {
    slug: 'battery-security-camera-charging',
    title: 'バッテリー式防犯カメラは何日もつ？充電切れで失敗しない選び方',
    description: 'バッテリー式防犯カメラの稼働時間が変わる要因を、検知回数、ライブ視聴、気温、Wi-Fi、ソーラー充電から整理します。',
    category: 'バッテリー',
    readMinutes: 6,
    updatedAt: '2026-08-31',
    conclusion: 'メーカー表記の最大日数だけでなく、設置場所の人通りと通知回数で考えることが重要です。充電しにくい場所ほど残量通知とソーラー対応を優先します。',
    productQuery: 'condition=no-power',
    securitySlug: 'no-drilling-camera',
    source: npaAction,
    sections: [
      { heading: '電池持ちは「検知回数」で大きく変わる', paragraphs: ['人や車が頻繁に通る場所では動体検知と録画が増え、バッテリー消費も大きくなります。道路へ向けすぎると不要通知が増えるため、検知範囲を絞ることも重要です。'] },
      { heading: 'ライブ映像を長く見るほど消費する', paragraphs: ['外出先から頻繁にライブ映像を見る運用は、待機中心の運用より電力を使います。家族で何度も確認する予定なら充電頻度を短めに見積もります。'] },
      { heading: '冬季や低温環境も確認', paragraphs: ['バッテリーは気温の影響を受けるため、屋外利用では使用可能温度と充電可能温度を確認します。日陰や寒冷地では最大稼働日数をそのまま期待しない方が安全です。'] },
      { heading: '高所へ付けるなら充電作業まで想像する', paragraphs: ['脚立が必要な位置へ設置すると、数か月に一度でも充電作業が負担になります。簡単に取り外せる構造か、USBケーブルを届かせられるかも確認します。'] },
      { heading: 'ソーラー対応は日照条件とセット', paragraphs: ['ソーラーパネル対応なら充電頻度を減らせる可能性がありますが、日陰や北向きでは十分に発電できないことがあります。撮影方向とパネル方向を別に調整できるかがポイントです。'] }
    ]
  },
  {
    slug: 'security-camera-night-vision',
    title: '夜に強い防犯カメラの選び方｜赤外線・カラー夜間撮影・ライトの違い',
    description: '夜間用防犯カメラを選ぶ際に確認したい赤外線撮影、カラー夜間撮影、補助ライト、逆光、設置高さを家庭向けに整理します。',
    category: '夜間撮影',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '夜間性能は「暗闇で見えるか」だけでなく、顔や服装を判別できる距離と照明条件で比較します。必要ならセンサーライトとの併用が有効です。',
    productQuery: 'category=camera&place=parking',
    securitySlug: 'parking-security-camera',
    source: npaAction,
    sections: [
      { heading: '赤外線は暗闇に強いが白黒になることが多い', paragraphs: ['赤外線撮影は周囲が暗くても人物や動きを確認しやすい一方、色の情報が少なくなる場合があります。服や車の色を確認したい用途ではカラー夜間撮影も比較します。'] },
      { heading: 'カラー夜間撮影には一定の光が必要', paragraphs: ['高感度センサーや補助ライトを使うカラー撮影でも、完全な暗闇では条件が厳しくなります。玄関灯や街灯など現地の明るさを確認します。'] },
      { heading: '人感ライトは抑止と撮影補助の両面で使う', paragraphs: ['人が近づいた際に点灯するライトは周囲を明るくし、カメラ映像の確認もしやすくします。警察庁も建物周囲の整理や防犯設備の活用を案内しています。'] },
      { heading: '逆光とヘッドライトに注意', paragraphs: ['玄関灯や車のヘッドライトが直接レンズへ入る位置では、人物が暗くつぶれる場合があります。昼夜で映像を確認し、角度を微調整します。'] },
      { heading: '夜間の実用距離で比較する', paragraphs: ['「夜間撮影対応」という表記だけでなく、設置位置から門、車、玄関までの距離で顔や動きを確認できるかを見ます。画角が広すぎると人物が小さくなる点にも注意します。'] }
    ]
  },
  {
    slug: 'home-security-camera-privacy-neighbor',
    title: '自宅の防犯カメラはどこまで映していい？近隣トラブルを避ける設置の考え方',
    description: '戸建ての防犯カメラで道路や隣家が映る場合の考え方を、撮影範囲、マスキング、音声録音、掲示、設置後確認から整理します。',
    category: '設置',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '自宅の防犯目的に必要な範囲を中心にし、隣家の窓や庭を常時大きく映さない配置へ調整します。プライバシーマスク機能がある機種も有効です。',
    productQuery: 'category=camera',
    source: npaAction,
    sections: [
      { heading: 'まず「何を守るために撮るか」を決める', paragraphs: ['玄関への接近、駐車場への侵入、勝手口周辺など目的を決めると、必要以上に広い範囲を撮影しにくくなります。防犯カメラは広く映せば良いとは限りません。'] },
      { heading: '隣家の窓や生活空間を避ける', paragraphs: ['カメラの向きを自宅敷地側へ寄せ、隣家の窓、玄関、庭が中心に入らないように調整します。設置時のプレビューだけでなく録画映像でも確認します。'] },
      { heading: 'プライバシーマスク機能を活用', paragraphs: ['映像の一部を黒塗り等で記録対象外にできる製品があります。道路や隣地を完全に避けられない場合は、マスク設定を使えるか確認します。'] },
      { heading: '音声録音は必要性を考える', paragraphs: ['映像だけで目的を達成できる場合は、常時音声録音を使わない選択もあります。製品ごとの録音設定や通知時だけ有効にできるかを確認します。'] },
      { heading: '設置後に昼夜の画角を再確認する', paragraphs: ['広角レンズでは想像以上に周辺が映ることがあります。昼と夜の両方で映像を見て、必要以上の範囲が入っていないか調整します。'] }
    ]
  },
  {
    slug: 'detached-house-security-camera-placement',
    title: '戸建ての防犯カメラはどこに付ける？玄関・駐車場・勝手口の優先順位',
    description: '戸建てに防犯カメラを設置する場所を、玄関、駐車場、勝手口、窓、死角の優先順位と画角から整理します。',
    category: '戸建て',
    readMinutes: 8,
    updatedAt: '2026-08-31',
    conclusion: '最初の1台は「人が敷地へ入る経路」と「玄関など主要出入口」を同時に確認しやすい位置を優先し、死角が残る場合に2台目を追加します。',
    productQuery: 'category=camera',
    source: npaRoutes,
    sections: [
      { heading: '侵入口だけでなく近づく経路を考える', paragraphs: ['警察庁の公開情報では、住宅では窓と表出入口からの侵入が多い傾向が示されています。カメラは侵入口の真上だけでなく、人がそこへ近づく経路を確認できる位置が有効です。'] },
      { heading: '玄関は来訪者の顔を確認できる高さへ', paragraphs: ['高すぎる位置から見下ろすだけでは顔が映りにくくなることがあります。いたずらされにくさとのバランスを取りながら、実際の映像で顔の見え方を確認します。'] },
      { heading: '駐車場は車と道路側の進入を同時に見る', paragraphs: ['車体だけをアップで映すより、車へ近づく人物の動線も入る画角が状況把握に役立ちます。夜間はヘッドライトの逆光も確認します。'] },
      { heading: '勝手口・裏庭は死角になりやすい', paragraphs: ['道路から見えにくい側面や裏側は、照明とカメラを組み合わせて見通しを補います。Wi-Fiや電源が届きにくい場所でもあるため設置前の確認が必要です。'] },
      { heading: '1台で無理に全部を映さない', paragraphs: ['極端な広角で家全体を映すと、人物が小さくなり詳細を確認しにくくなります。重要な場所を絞り、必要なら複数台へ分ける方が実用的です。'] }
    ]
  },
  {
    slug: 'delivery-entrance-security',
    title: '宅配を受け取る玄関の防犯対策｜ドアを開ける前にできる5つのこと',
    description: '宅配や訪問者対応時の玄関防犯を、インターホン、置き配、補助錠、ドア周辺確認、録画設備から整理します。',
    category: '玄関',
    readMinutes: 6,
    updatedAt: '2026-08-31',
    conclusion: '訪問者対応では、玄関を開ける前に相手を確認し、必要に応じて非対面受取を使えるようにするとリスクを下げやすくなります。',
    productQuery: 'place=entrance',
    securitySlug: 'entrance-security',
    source: npaAction,
    sections: [
      { heading: 'まずインターホン越しに確認する', paragraphs: ['警察庁は宅配事業者を装った強盗等への対策として、非対面での荷物受取に関する周知も行っています。相手を確認できないまま玄関を開けない運用を家族で共有します。'] },
      { heading: '置き配・宅配ボックスを使える状況を整える', paragraphs: ['対面で受け取る必要がない荷物は、事業者の利用条件に沿って置き配や宅配ボックスを活用する方法があります。玄関前の荷物自体が長時間放置されない運用も考えます。'] },
      { heading: '録画付きドアホン・カメラは確認を補助する', paragraphs: ['外出中の訪問履歴を確認したい場合は録画や通知機能が役立ちます。カメラを追加する場合は玄関先の必要範囲を中心に画角を調整します。'] },
      { heading: '玄関周辺に合鍵を置かない', paragraphs: ['警察庁は合鍵を玄関付近へ置かないことも案内しています。植木鉢、郵便受け、メーターボックス等に隠す方法は避けます。'] },
      { heading: '家族全員で対応ルールを揃える', paragraphs: ['子どもや高齢の家族を含め、知らない訪問者に対してすぐドアを開けない、困ったときは家族へ連絡するなど基本ルールを共有します。'] }
    ]
  },
  {
    slug: 'window-supplementary-lock-selection',
    title: '窓用補助錠はどこに付ける？後付け防犯で確認したい種類と使い方',
    description: '窓用補助錠の選び方を、サッシ形状、取り付け位置、換気状態、原状回復、防犯フィルムとの組み合わせから整理します。',
    category: '窓',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '補助錠は既存のクレセント錠とは別の位置に追加し、窓を開けるまでの手間を増やす用途で考えます。サッシ適合と日常の使いやすさも重要です。',
    productQuery: 'place=window',
    securitySlug: 'window-security',
    source: npaParts,
    sections: [
      { heading: '補助錠の役割は「もう1か所外す必要を作る」こと', paragraphs: ['窓のクレセント錠だけに頼らず別位置へ施錠点を追加すると、侵入時に必要な操作を増やせます。警察庁も窓・ドアなど開口部の防犯性能向上を案内しています。'] },
      { heading: 'サッシの厚み・レール形状を確認', paragraphs: ['挟み込み型、粘着型、レール固定型などで対応できる窓が異なります。購入前にサッシ寸法と取付スペースを測ります。'] },
      { heading: '高い位置と低い位置の使いやすさを比較', paragraphs: ['侵入対策だけを考えて操作しにくい場所へ付けると、日常的に使わなくなる可能性があります。家族が毎日施錠できる位置を選びます。'] },
      { heading: '換気用に少し開けた状態を防犯状態と考えない', paragraphs: ['補助錠によっては窓を少し開けた状態で固定できる製品もありますが、換気状態が十分な侵入対策になるとは限りません。就寝・外出時は確実に閉める運用を基本にします。'] },
      { heading: 'フィルムやセンサーとは役割が違う', paragraphs: ['補助錠は解錠の手間を増やす対策、防犯フィルムはガラス破壊に時間をかけさせる対策、センサーは異常を知らせる対策です。必要に応じて役割の異なるものを組み合わせます。'] }
    ]
  },
  {
    slug: 'sensor-light-home-security',
    title: '人感センサーライトは防犯に意味ある？戸建てで失敗しない設置場所',
    description: '人感センサーライトを家庭防犯に使う際の役割を、抑止、夜間視認性、誤検知、ソーラー、カメラ併用から整理します。',
    category: 'センサーライト',
    readMinutes: 6,
    updatedAt: '2026-08-31',
    conclusion: 'センサーライトだけで侵入を防ぐものではありませんが、暗い死角を減らし、人の接近を目立たせる補助対策として使いやすい機器です。',
    productQuery: 'category=light',
    source: npaAction,
    sections: [
      { heading: 'ライトの役割は「暗い場所をそのままにしない」こと', paragraphs: ['夜間に人の接近で明るくなると、周囲から見えやすくなり、カメラ映像も確認しやすくなります。玄関、勝手口、家の側面など暗い場所を優先します。'] },
      { heading: '道路や隣家へ向けすぎない', paragraphs: ['強い光が道路や隣家へ直接向くと迷惑になる場合があります。照射範囲と角度を調整し、自宅敷地の必要範囲を中心にします。'] },
      { heading: '小動物や植栽による誤検知を減らす', paragraphs: ['風で動く枝や猫などで頻繁に点灯すると、電池消費や近隣への影響が増えます。センサー角度や検知感度を調整できる製品は扱いやすくなります。'] },
      { heading: 'ソーラー式は日照を確認', paragraphs: ['配線不要で設置しやすい一方、日陰では充電不足になる可能性があります。冬場も含めて日が当たる位置へパネルを向けられるか確認します。'] },
      { heading: '防犯カメラと組み合わせる', paragraphs: ['ライトで人物を照らし、カメラで記録するように役割を分けると夜間対策を組み立てやすくなります。カメラ側の露出が白飛びしないかも設置後に確認します。'] }
    ]
  },
  {
    slug: 'home-security-budget-10000',
    title: '1万円以内で始める家の防犯対策｜高い機器を買う前に優先したいこと',
    description: '予算1万円前後から始める家庭防犯を、補助錠、センサーライト、開閉センサー、施錠習慣、死角整理の順に整理します。',
    category: '低予算',
    readMinutes: 7,
    updatedAt: '2026-08-31',
    conclusion: '低予算ではカメラ1台へ全額を使うより、無締りを減らし、窓・玄関の侵入耐性と夜間の死角を順に改善する方が家全体を見直しやすくなります。',
    productQuery: 'condition=no-monthly-fee',
    source: npaStats,
    sections: [
      { heading: '最初の0円対策は施錠と家の周囲の見直し', paragraphs: ['警察庁は令和7年の住宅対象侵入窃盗を1万7,152件と公表しており、前年比7.2％増加しています。まず玄関・勝手口・窓の施錠、合鍵の管理、死角になる物の整理など費用をかけずにできる項目から確認します。'] },
      { heading: '数千円なら窓の補助錠や開閉センサー', paragraphs: ['侵入口になりやすい窓では、補助錠で施錠点を増やす、開閉センサーで異常に気づきやすくするなど、小さな設備から追加できます。'] },
      { heading: '暗い場所にはセンサーライト', paragraphs: ['玄関脇、勝手口、家の側面など夜間に暗い場所へライトを追加すると、見通しを改善できます。配線が難しい場所ではソーラー式も候補です。'] },
      { heading: 'カメラは「必要な場所が分かってから」選ぶ', paragraphs: ['予算を抑えたいほど、最初から高機能カメラを買うより、玄関・駐車場・裏庭など何を記録したいか決めてから選ぶ方が無駄を減らせます。'] },
      { heading: '月額費用を含めて予算を考える', paragraphs: ['本体が安くてもクラウド保存やSIM通信で継続費用がかかる場合があります。初期費用1万円だけでなく、年間の固定費が許容できるかも確認します。'] }
    ]
  }
];

const journal = import.meta.glob<SeoArticle>('./journal/*.json', {eager:true, import:'default'});
const known = new Set(originals.map(a=>a.slug));
for (const [path, item] of Object.entries(journal)) {
  if (path !== './journal/'+item.slug+'.json' || !/^[a-z0-9-]+$/.test(item.slug) ||
      known.has(item.slug) || !item.title?.trim() || !item.description?.trim() ||
      !item.conclusion?.trim() || !item.category || !(item.readMinutes>0) ||
      !item.source?.url.startsWith('https://') || !item.source.label ||
      !item.publishedAt || !Number.isFinite(Date.parse(item.publishedAt)) ||
      !Number.isFinite(Date.parse(item.updatedAt)) || item.updatedAt<item.publishedAt ||
      !(item.sections?.length >= 4) || item.sections.some(s=>!s.heading || !s.paragraphs?.length)) {
    throw new Error('記事の必須項目、日付、重複を確認してください '+path);
  }
  known.add(item.slug);
}
export const seoArticles = [...Object.values(journal),...originals].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
