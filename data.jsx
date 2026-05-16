// Character data
const CHAEDA = {
  name: "ちゃえだ",
  nameRomaji: "Chaeda",
  mbti: "ISTP",
  mbtiTagline: "静けさの中で、すべてを見抜く職人。",
  birthday: "4 / 27",
  bloodType: "O",
  zodiac: "牡牛座",
  gender: "男",
  catchCopy: "静かな体温で、いつの間にか逃げられなくなる男。",
  monsterType: "感情隠蔽型・静熱モンスター",
  vibe: {
    left: "無言が似合う。夜と相性がいい。",
    right: "静かな体温で、いつの間にか逃げられなくなる男。",
  },
};

const TRAITS = [
  {
    id: "essence",
    label: "本質",
    en: "ESSENCE",
    icon: "compass",
    summary: "表面は静かで合理的。",
    body: "表面は静かで合理的。感情を見せる必要をあまり感じないが、内側は繊細で観察力が鋭い。軽く生きているようで、実は大切なものへの執着は深い。",
  },
  {
    id: "atmosphere",
    label: "空気感",
    en: "ATMOSPHERE",
    icon: "rain",
    summary: "深夜2時のコンビニ帰り。",
    body: "深夜2時のコンビニ帰り。雨上がりのアスファルト。無言でも成立する関係。冷たさではなく、触れたら熱が移りそうな静けさ。",
  },
  {
    id: "love",
    label: "恋愛傾向",
    en: "AFFECTION",
    icon: "heart",
    summary: "好きになるまで慎重。",
    body: "好きになるまで慎重で時間がかかるが、好きになった後は深い。依存したくない、重くなりたくない気持ちが強く、寂しさを見せる前に距離を取りがち。黙っていても察してくれる相手に弱い。",
  },
  {
    id: "magnet",
    label: "惹き込む部分",
    en: "MAGNETISM",
    icon: "star",
    summary: "感情を説明しない。",
    body: "感情を説明しない。目だけで空気を変える。静かなのに存在感がある。ふとした瞬間だけ優しい。一人で完成してそうなのに少し危うい。",
  },
  {
    id: "dependency",
    label: "依存性",
    en: "DEPENDENCY",
    icon: "lock",
    summary: "表面は低依存、内面は深い。",
    body: "表面は低依存、内面はかなり深い。「理解された」と感じた瞬間だけ、心の奥を渡してしまうタイプ。",
  },
  {
    id: "swamp",
    label: "沼要素",
    en: "ADDICTION",
    icon: "ripple",
    summary: "無言が成立する。",
    body: "無言が成立する。感情を全部言わない。急に弱さが見える。特別扱いが自然。独占欲が静か。派手ではなく、じわじわ侵食する静かな中毒。",
  },
  {
    id: "monster",
    label: "モンスター属性",
    en: "MONSTER TYPE",
    icon: "flame",
    summary: "感情隠蔽型・静熱モンスター。",
    body: "近づくと落ち着くのに、離れると異常に気になる。感情を抑えるほど存在感が濃くなる。",
  },
];

const KEYWORDS = [
  "静かな体温",
  "雨上がり",
  "無言が似合う",
  "夜と相性がいい",
  "観察力が鋭い",
  "一人の時間が好き",
  "実は優しい",
  "感情を隠すのが上手い",
  "深夜2時",
  "じわじわ侵食",
];

window.CHAEDA = CHAEDA;
window.TRAITS = TRAITS;
window.KEYWORDS = KEYWORDS;
