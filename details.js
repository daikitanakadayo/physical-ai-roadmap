// ===== 用語ごとのリッチ解説（FANUC流：例え＋やさしい定義＋具体例）=====
// prereq: 先に学ぶべき用語id / long: 詳しい説明HTML / media: 図解・動画 / related: 関連用語
window.DETAILS = {

/* ───────── 01. Physical AI 概念 ───────── */

'physical-ai': {
  prereq: [],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>画面の中だけで完結する従来のAIと違い、<b>現実世界の「身体」（ロボットや機械）を動かして、物理的な作業をこなすAI</b>のことです。</p></div>
    <div class="blk"><h3>たとえると</h3><p>ChatGPTのような生成AIが「頭脳だけの存在」だとすれば、Physical AIは<b>頭脳に手足とセンサを付けて現実世界に出てきたAI</b>。文章を返すのではなく、物を掴む・歩く・溶接するといった「行動」を返します。</p></div>
    <div class="blk"><h3>従来のAIとの違い</h3>
      <table class="cmp">
        <tr><th></th><th>生成AI</th><th>Physical AI</th></tr>
        <tr><td>主な出力</td><td>文章・画像</td><td>身体の動き・力</td></tr>
        <tr><td>活動の場</td><td>デジタル空間</td><td>現実世界</td></tr>
        <tr><td>失敗のコスト</td><td>やり直せる</td><td>転倒・破損など物理的</td></tr>
      </table>
    </div>
    <div class="blk"><h3>なぜ今ホットなのか</h3><p>GPUによる大規模シミュレーション・強化学習・基盤モデルが揃い、ロボットが「自分で動き方を学ぶ」ことが現実的になったため。溶接ロボットや四足歩行ロボットもこの流れの中にあります。</p></div>
  `,
  media: [
    {type:'svg', cap:'Physical AI＝頭脳（AI）＋身体（ロボット）＋感覚（センサ）', svg:`<svg viewBox="0 0 400 180"><circle cx="200" cy="45" r="26" fill="none" stroke="#818cf8" stroke-width="2"/><text x="200" y="50" text-anchor="middle" fill="#818cf8" font-size="13">頭脳 AI</text><rect x="150" y="100" width="100" height="50" rx="8" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="200" y="130" text-anchor="middle" fill="#38bdf8" font-size="13">身体 ロボット</text><circle cx="90" cy="125" r="22" fill="none" stroke="#4ade80" stroke-width="2"/><text x="90" y="129" text-anchor="middle" fill="#4ade80" font-size="11">感覚</text><line x1="200" y1="71" x2="200" y2="100" stroke="#94a3b8" stroke-dasharray="4"/><line x1="112" y1="125" x2="150" y2="125" stroke="#94a3b8" stroke-dasharray="4"/></svg>`},
    {type:'video', q:'Physical AI NVIDIA robot', cap:'Physical AIの実例動画を見る'}
  ],
  related: ['embodied-ai','foundation-model-r','sim2real-concept']
},

'embodied-ai': {
  prereq: ['physical-ai'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>身体（ボディ）を持ち、環境とぶつかったり触れたりしながら学ぶAI</b>。Physical AIとほぼ同義ですが、特に「身体を持つこと自体が知能に重要」という考え方を強調する言葉です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>赤ちゃんが転びながら歩き方を覚えるように、<b>身体で世界に触れることでしか得られない学び</b>があります。机上で教科書を読むだけでは自転車に乗れないのと同じ発想です。</p></div>
    <div class="blk"><h3>もう少し詳しく</h3><p>「知能は脳の中だけにあるのではなく、身体と環境の相互作用の中に立ち現れる」とする <b>身体性（Embodiment）</b> の考え方が背景にあります。歩行ロボットが地面の感触から学ぶのはまさにこれ。</p></div>
  `,
  media: [
    {type:'video', q:'embodied AI robot learning to walk', cap:'身体で学ぶロボットの動画'}
  ],
  related: ['physical-ai','proprioception']
},

'cerebral': {
  prereq: ['physical-ai'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ロボットの制御を、人間の脳になぞらえて<b>「大脳系＝考える担当」「小脳系＝動かす担当」</b>の2階建てに分ける考え方です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>コップを取るとき、人間は「あのコップを取ろう」と<b>大脳</b>で決め、実際に腕を滑らかに動かす細かい調整は<b>小脳</b>が無意識にこなしています。ロボットも同じ役割分担をします。</p></div>
    <div class="blk"><h3>2つの役割</h3>
      <table class="cmp">
        <tr><th></th><th>大脳系</th><th>小脳系</th></tr>
        <tr><td>役割</td><td>高次のタスク計画・判断</td><td>低次の運動制御</td></tr>
        <tr><td>周期</td><td>ゆっくり（数Hz）</td><td>速い（数百〜1000Hz）</td></tr>
        <tr><td>例</td><td>「次は右へ進む」</td><td>各関節を滑らかに動かす</td></tr>
      </table>
    </div>
    <div class="blk"><h3>なぜ分けるのか</h3><p>「考える処理」は重く遅い、「動かす処理」は軽く速い必要がある。役割を分けることで、ふらつかず安定して動けます。ヒューマノイド制御の基本構造です。</p></div>
  `,
  media: [
    {type:'svg', cap:'大脳系（計画）と小脳系（運動制御）の階層', svg:`<svg viewBox="0 0 400 180"><rect x="120" y="20" width="160" height="40" rx="8" fill="none" stroke="#818cf8" stroke-width="2"/><text x="200" y="45" text-anchor="middle" fill="#818cf8" font-size="12">大脳系：何をするか決める</text><rect x="120" y="100" width="160" height="40" rx="8" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="200" y="125" text-anchor="middle" fill="#38bdf8" font-size="12">小脳系：どう動かすか</text><line x1="200" y1="60" x2="200" y2="100" stroke="#94a3b8" marker-end="url(#a)"/><text x="225" y="85" fill="#94a3b8" font-size="10">指令</text><defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#94a3b8"/></marker></defs></svg>`}
  ],
  related: ['hierarchical-rl','whole-body-ctrl','locomotion']
},

'cps': {
  prereq: ['physical-ai'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>コンピュータ（Cyber）と現実の機械（Physical）を一体化させたシステム</b>。センサで現実を読み取り、計算して、機械を動かす——という循環を回します。</p></div>
    <div class="blk"><h3>たとえると</h3><p>エアコンが「室温を測る→計算する→風量を変える」を繰り返すのと同じ。これを工場・ロボット・自動車など大規模に広げたものがCPSです。</p></div>
    <div class="blk"><h3>Physical AIとの関係</h3><p>CPSは「計算と物理をつなぐ仕組み」全般を指す広い言葉。その中で<b>賢い判断をAIが担うようになったもの</b>がPhysical AIだと考えると分かりやすいです。</p></div>
  `,
  media: [
    {type:'svg', cap:'現実→計算→現実 のループ', svg:`<svg viewBox="0 0 400 160"><circle cx="90" cy="80" r="34" fill="none" stroke="#4ade80" stroke-width="2"/><text x="90" y="84" text-anchor="middle" fill="#4ade80" font-size="11">現実 物理</text><circle cx="310" cy="80" r="34" fill="none" stroke="#818cf8" stroke-width="2"/><text x="310" y="84" text-anchor="middle" fill="#818cf8" font-size="11">計算 Cyber</text><path d="M124,65 Q200,20 276,65" fill="none" stroke="#94a3b8" marker-end="url(#b)"/><text x="200" y="40" text-anchor="middle" fill="#94a3b8" font-size="10">センサで読む</text><path d="M276,95 Q200,140 124,95" fill="none" stroke="#94a3b8" marker-end="url(#b)"/><text x="200" y="130" text-anchor="middle" fill="#94a3b8" font-size="10">機械を動かす</text><defs><marker id="b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#94a3b8"/></marker></defs></svg>`}
  ],
  related: ['physical-ai','digital-twin']
},

'digital-twin': {
  prereq: ['physical-ai','cps'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>実機とそっくりな「仮想のコピー」をコンピュータ内に作り、本物と同期させたもの</b>。本物を触らずに状態監視や予測ができます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>ゲームの中に現実の工場ラインを丸ごと再現し、<b>現実が動くと画面の中も同じように動く</b>イメージ。「もし速度を上げたら？」を仮想側で先に試せます。</p></div>
    <div class="blk"><h3>なぜ便利か</h3><p>本物の溶接ロボットで実験すると失敗が高コスト。デジタルツインなら<b>壊さず・止めず・先回りして</b>不具合や寿命を予測できます。NVIDIA Omniverse などが有名。</p></div>
  `,
  media: [
    {type:'video', q:'digital twin robot factory omniverse', cap:'デジタルツインの実例'}
  ],
  related: ['cps','sim2real-concept','isaac-sim']
},

'sim2real-concept': {
  prereq: ['physical-ai'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>シミュレータの中で覚えた動き方を、そのまま本物のロボットに移すこと</b>。Physical AIの学習の中心テーマです。</p></div>
    <div class="blk"><h3>なぜシミュレータで学ぶのか</h3><p>本物で何万回も転ばせると壊れてしまいます。シミュレータなら<b>GPUで数千体を同時に・高速に・無料で</b>練習させられる。だからまず仮想で鍛え、最後に実機へ移します。</p></div>
    <div class="blk"><h3>難しさ＝壁</h3><p>仮想と現実は完全には一致しないため、移した瞬間に動きが崩れることがある。この差を <a class="tlink" href="term.html?id=reality-gap">リアリティギャップ</a> と呼び、これを埋める工夫（後で学ぶドメインランダム化など）が肝になります。</p></div>
  `,
  media: [
    {type:'svg', cap:'仮想で学習 → 実機へ転移', svg:`<svg viewBox="0 0 400 150"><rect x="30" y="50" width="130" height="55" rx="8" fill="none" stroke="#fb923c" stroke-width="2"/><text x="95" y="74" text-anchor="middle" fill="#fb923c" font-size="12">シミュレータ</text><text x="95" y="92" text-anchor="middle" fill="#94a3b8" font-size="10">数千体を高速学習</text><rect x="240" y="50" width="130" height="55" rx="8" fill="none" stroke="#4ade80" stroke-width="2"/><text x="305" y="74" text-anchor="middle" fill="#4ade80" font-size="12">実機</text><text x="305" y="92" text-anchor="middle" fill="#94a3b8" font-size="10">本物のロボット</text><line x1="160" y1="77" x2="240" y2="77" stroke="#38bdf8" stroke-width="2" marker-end="url(#c)"/><text x="200" y="68" text-anchor="middle" fill="#38bdf8" font-size="10">転移</text><defs><marker id="c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#38bdf8"/></marker></defs></svg>`},
    {type:'video', q:'sim to real robot transfer reinforcement learning', cap:'Sim2Realの実演動画'}
  ],
  related: ['reality-gap','sim2sim','domain-rand']
},

'sim2sim': {
  prereq: ['sim2real-concept'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>あるシミュレータで覚えた動きを、別のシミュレータに移すこと</b>。実機へ移す前の「腕試し」として使います。</p></div>
    <div class="blk"><h3>なぜやるのか</h3><p>いきなり実機（高コスト・危険）に移すのは怖い。そこで<b>別の物理エンジンで一度試し</b>、ちゃんと動くか・特定のシミュレータに過剰適応していないかを確かめます。実機転移の予行演習です。</p></div>
  `,
  media: [],
  related: ['sim2real-concept','reality-gap','mujoco']
},

'reality-gap': {
  prereq: ['sim2real-concept'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>シミュレーションと現実の「物理のズレ」</b>のこと。摩擦・重さ・センサの遅れなどが微妙に違い、これが原因で仮想では完璧でも実機で失敗します。</p></div>
    <div class="blk"><h3>たとえると</h3><p>ゲームのレースで上手でも、本物の車では路面・タイヤ・風が違って同じようには走れない。あの「ゲームと現実の違い」がリアリティギャップです。</p></div>
    <div class="blk"><h3>どう乗り越える？</h3><p>わざと仮想側の物理をバラバラに変えて「どんな現実でも通用する」動きを学ばせる——後で学ぶ <a class="tlink" href="term.html?id=domain-rand">ドメインランダム化</a> が代表的な対策です。</p></div>
  `,
  media: [
    {type:'svg', cap:'仮想と現実のズレ＝リアリティギャップ', svg:`<svg viewBox="0 0 400 150"><rect x="40" y="55" width="120" height="50" rx="8" fill="none" stroke="#fb923c" stroke-width="2"/><text x="100" y="85" text-anchor="middle" fill="#fb923c" font-size="12">仮想の物理</text><rect x="240" y="55" width="120" height="50" rx="8" fill="none" stroke="#4ade80" stroke-width="2"/><text x="300" y="85" text-anchor="middle" fill="#4ade80" font-size="12">現実の物理</text><line x1="165" y1="80" x2="235" y2="80" stroke="#f87171" stroke-width="2" stroke-dasharray="5"/><text x="200" y="70" text-anchor="middle" fill="#f87171" font-size="11">GAP</text></svg>`}
  ],
  related: ['sim2real-concept','domain-rand','sys-id']
},

'sys-id': {
  prereq: ['sim2real-concept','reality-gap'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>本物のロボットを動かしたデータから、その重さ・摩擦・モータ特性などの「数値」を逆算する作業</b>。シミュレータを現実に近づけるために行います。</p></div>
    <div class="blk"><h3>たとえると</h3><p>初めて乗る自転車でも、少しこいでみれば「重い／よく滑る」と体で掴めます。あれを数式で精密にやり、<b>シミュレータの設定値に反映</b>するのがシステム同定です。</p></div>
    <div class="blk"><h3>役割</h3><p>同定でシミュレータを実機に寄せるほど <a class="tlink" href="term.html?id=reality-gap">リアリティギャップ</a> が縮まり、Sim2Realの成功率が上がります。</p></div>
  `,
  media: [],
  related: ['reality-gap','sim2real-concept','actuator-net']
},

'foundation-model-r': {
  prereq: ['physical-ai'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>大量のデータで先に賢くしておいた「ロボット用の汎用AI」</b>。一つのタスク専用ではなく、いろいろなロボット・作業に使い回せるのが特徴です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>ChatGPTが「何でも質問できる土台」であるように、<b>ロボット版の土台モデル</b>。掴む・運ぶ・開けるなど多様な作業の共通ベースになります。</p></div>
    <div class="blk"><h3>なぜ重要か</h3><p>従来はタスクごとにゼロから学習が必要でした。基盤モデルがあれば<b>少ない追加学習で新しい作業に対応</b>できる。Google の RT-2 などが代表例で、後で学ぶ <a class="tlink" href="term.html?id=vla">VLA</a> もこの仲間です。</p></div>
  `,
  media: [
    {type:'video', q:'robotics foundation model RT-2 google', cap:'ロボット基盤モデルの解説'}
  ],
  related: ['world-model','vla','llm']
},

'world-model': {
  prereq: ['physical-ai','foundation-model-r'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「こう動かしたら世界はこう変わる」を頭の中で予測できるAI</b>。実際に動かす前に、結果を内部でシミュレーションできます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>人間がボールを投げる前に「これくらいの力ならあそこに落ちる」と<b>頭の中で先読み</b>するのと同じ。ロボットがこの「予測する脳内モデル」を持つと、無駄な失敗を減らせます。</p></div>
    <div class="blk"><h3>役割</h3><p>世界モデルがあれば、現実で試さずとも<b>頭の中で何手も先を試せる</b>ため、学習が速く・安全になります。Physical AIの中核研究テーマの一つ。</p></div>
  `,
  media: [
    {type:'svg', cap:'行動→世界モデルで結果を予測→選ぶ', svg:`<svg viewBox="0 0 400 150"><rect x="20" y="55" width="90" height="45" rx="8" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="65" y="82" text-anchor="middle" fill="#38bdf8" font-size="12">行動候補</text><rect x="155" y="55" width="100" height="45" rx="8" fill="none" stroke="#c084fc" stroke-width="2"/><text x="205" y="76" text-anchor="middle" fill="#c084fc" font-size="11">世界モデル</text><text x="205" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">結果を予測</text><rect x="300" y="55" width="80" height="45" rx="8" fill="none" stroke="#4ade80" stroke-width="2"/><text x="340" y="82" text-anchor="middle" fill="#4ade80" font-size="12">最善を選ぶ</text><line x1="110" y1="77" x2="155" y2="77" stroke="#94a3b8" marker-end="url(#d)"/><line x1="255" y1="77" x2="300" y2="77" stroke="#94a3b8" marker-end="url(#d)"/><defs><marker id="d" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#94a3b8"/></marker></defs></svg>`}
  ],
  related: ['foundation-model-r','model-free','mpc']
},

/* ───────── 02. 深層学習基礎 ───────── */

'nn': {
  prereq: [],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>たくさんの「数の変換装置（ニューロン）」を網の目につなぎ、入力から出力への複雑な関係を学習する仕組み</b>。AIの土台です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>大勢の人が伝言ゲームをして、最後に答えを出すイメージ。<b>各人（ニューロン）が少しずつ計算し、全体で賢い判断</b>を作ります。練習（学習）を重ねるほど精度が上がります。</p></div>
    <div class="blk"><h3>ロボットでは</h3><p>「センサの値（入力）→ どう動くか（出力）」という関係をニューラルネットが学びます。歩行ロボットの「頭脳」の正体がこれです。</p></div>
  `,
  media: [
    {type:'svg', cap:'入力→中間層→出力（簡単なニューラルネット）', svg:`<svg viewBox="0 0 400 180"><g fill="#38bdf8"><circle cx="60" cy="50" r="9"/><circle cx="60" cy="90" r="9"/><circle cx="60" cy="130" r="9"/></g><g fill="#818cf8"><circle cx="200" cy="40" r="9"/><circle cx="200" cy="75" r="9"/><circle cx="200" cy="110" r="9"/><circle cx="200" cy="145" r="9"/></g><g fill="#4ade80"><circle cx="340" cy="75" r="9"/><circle cx="340" cy="110" r="9"/></g><g stroke="#475569" stroke-width="1"><line x1="60" y1="50" x2="200" y2="40"/><line x1="60" y1="50" x2="200" y2="110"/><line x1="60" y1="90" x2="200" y2="75"/><line x1="60" y1="130" x2="200" y2="145"/><line x1="200" y1="40" x2="340" y2="75"/><line x1="200" y1="110" x2="340" y2="110"/><line x1="200" y1="145" x2="340" y2="110"/></g><text x="60" y="160" text-anchor="middle" fill="#94a3b8" font-size="10">入力</text><text x="200" y="170" text-anchor="middle" fill="#94a3b8" font-size="10">中間層</text><text x="340" y="150" text-anchor="middle" fill="#94a3b8" font-size="10">出力</text></svg>`}
  ],
  related: ['mlp','activation','backprop']
},

'mlp': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>最もシンプルなニューラルネット</b>。層をまっすぐ重ねただけの構造で、ロボットの強化学習では「頭脳」としてこれが最もよく使われます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>工場のベルトコンベア。<b>入力が層から層へ一方通行で流れ</b>、最後に答えが出ます。シンプルだからこそ高速で、リアルタイム制御に向いています。</p></div>
    <div class="blk"><h3>なぜロボットに多い？</h3><p>画像はCNN、文章はTransformerが得意ですが、関節角や速度といった<b>数値の並び（ベクトル）</b>を扱う歩行制御では、軽くて速いMLPが最適なことが多いのです。</p></div>
  `,
  media: [],
  related: ['nn','activation','policy']
},

'activation': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ニューロンに<b>「非線形のひとひねり」を加える関数</b>。これが無いとネットは単純な足し算しかできず、複雑なことを学べません。</p></div>
    <div class="blk"><h3>たとえると</h3><p>電気のスイッチに近い。<b>入力が一定を超えたらON</b>のように、メリハリのある反応を作ることで、曲がった複雑な関係も表現できるようになります。</p></div>
    <div class="blk"><h3>よく使う種類</h3><p><b>ReLU</b>（マイナスは0、プラスはそのまま）が定番。ロボットRLでは滑らかな <b>ELU</b> もよく使われます。</p></div>
  `,
  media: [
    {type:'svg', cap:'ReLU：マイナスは0、プラスはそのまま', svg:`<svg viewBox="0 0 400 160"><line x1="40" y1="120" x2="360" y2="120" stroke="#475569"/><line x1="200" y1="20" x2="200" y2="140" stroke="#475569"/><polyline points="60,120 200,120 340,40" fill="none" stroke="#38bdf8" stroke-width="3"/><text x="350" y="135" fill="#94a3b8" font-size="10">入力</text><text x="210" y="30" fill="#94a3b8" font-size="10">出力</text></svg>`}
  ],
  related: ['nn','mlp']
},

'batchnorm': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>各層を流れる数値を<b>「ちょうど良い大きさ」に整える</b>テクニック。学習が速く・安定します。</p></div>
    <div class="blk"><h3>たとえると</h3><p>料理で味見しながら塩加減を毎回そろえるようなもの。<b>層ごとに値が暴れないよう正規化</b>することで、全体の学習がスムーズになります。</p></div>
  `,
  media: [],
  related: ['nn','obs-norm']
},

'dropout': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>学習中に<b>わざと一部のニューロンを休ませる</b>手法。丸暗記（過学習）を防ぎます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>チームの一部を毎回交代で休ませて練習すると、誰か一人に頼りきらない<b>強いチーム</b>ができる。ネットも特定のニューロンに依存しなくなり、応用が利くようになります。</p></div>
  `,
  media: [],
  related: ['overfitting','nn']
},

'grad-descent': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>AIが学習する基本原理。<b>「間違いが減る方向」へ少しずつパラメータを動かして正解に近づける</b>方法です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>霧の中で山を下りるとき、<b>足元の一番急な下り方向へ一歩ずつ進む</b>。これを繰り返せば谷（＝間違いが最小の点）にたどり着きます。「勾配（傾き）」を見て「降りる」から勾配降下法。</p></div>
    <div class="blk"><h3>一歩の大きさ＝学習率</h3><p>歩幅が大きすぎると谷を飛び越え、小さすぎると進まない。この歩幅の調整は後で学ぶ <a class="tlink" href="term.html?id=lr-sched">学習率スケジュール</a> につながります。</p></div>
  `,
  media: [
    {type:'svg', cap:'坂を下って谷（最小の間違い）へ', svg:`<svg viewBox="0 0 400 160"><path d="M30,40 Q200,200 370,40" fill="none" stroke="#475569" stroke-width="2"/><circle cx="90" cy="92" r="7" fill="#f87171"/><circle cx="160" cy="128" r="7" fill="#fb923c"/><circle cx="200" cy="138" r="7" fill="#4ade80"/><text x="90" y="80" text-anchor="middle" fill="#f87171" font-size="10">開始</text><text x="200" y="155" text-anchor="middle" fill="#4ade80" font-size="10">最小点</text></svg>`}
  ],
  related: ['backprop','lr-sched']
},

'backprop': {
  prereq: ['nn','grad-descent'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ニューラルネットの<b>「どこをどう直せば正解に近づくか」を、出力側から入力側へ逆算する</b>計算アルゴリズム。学習の心臓部です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>テストで間違えたとき「最後の計算ミス？その前の考え方？」と<b>結果から原因をさかのぼって責任を分配</b>するのと同じ。各ニューロンの「直すべき量」を効率よく求めます。</p></div>
    <div class="blk"><h3>役割</h3><p>逆伝播で求めた「直す量（勾配）」を使い、<a class="tlink" href="term.html?id=grad-descent">勾配降下法</a> でパラメータを更新します。2つはセットで動きます。</p></div>
  `,
  media: [],
  related: ['grad-descent','nn']
},

'overfitting': {
  prereq: ['nn'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>練習問題を丸暗記しすぎて、本番（未知のデータ）で点が取れなくなる現象</b>。AI学習で最も避けたい失敗の一つです。</p></div>
    <div class="blk"><h3>たとえると</h3><p>過去問の答えだけ暗記した受験生は、少し問われ方が変わると解けない。AIも<b>訓練データに合わせすぎると応用が利かなく</b>なります。</p></div>
    <div class="blk"><h3>ロボットでは</h3><p>特定のシミュレータ環境にだけ適応しすぎると、実機で失敗します。これを防ぐのが <a class="tlink" href="term.html?id=domain-rand">ドメインランダム化</a> や <a class="tlink" href="term.html?id=dropout">ドロップアウト</a>。</p></div>
  `,
  media: [
    {type:'svg', cap:'ちょうど良い学習 vs 過学習', svg:`<svg viewBox="0 0 400 160"><g><circle cx="60" cy="60" r="4" fill="#94a3b8"/><circle cx="100" cy="90" r="4" fill="#94a3b8"/><circle cx="140" cy="70" r="4" fill="#94a3b8"/><circle cx="180" cy="100" r="4" fill="#94a3b8"/><path d="M50,70 Q120,70 190,95" fill="none" stroke="#4ade80" stroke-width="2"/><text x="120" y="135" text-anchor="middle" fill="#4ade80" font-size="10">ちょうど良い</text></g><g><circle cx="240" cy="60" r="4" fill="#94a3b8"/><circle cx="280" cy="90" r="4" fill="#94a3b8"/><circle cx="320" cy="70" r="4" fill="#94a3b8"/><circle cx="360" cy="100" r="4" fill="#94a3b8"/><path d="M240,60 Q260,110 280,90 Q300,55 320,70 Q345,115 360,100" fill="none" stroke="#f87171" stroke-width="2"/><text x="300" y="135" text-anchor="middle" fill="#f87171" font-size="10">過学習（暗記）</text></g></svg>`}
  ],
  related: ['dropout','generalization','domain-rand']
},

/* ───────── 03. ロボティクス基礎 ───────── */

'robot': {
  prereq: [],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「感じる（センサ）・考える（制御器）・動く（アクチュエータ）」の3点セットを持ち、自分で動く機械</b>のことです。</p></div>
    <div class="blk"><h3>3つの要素</h3>
      <table class="cmp">
        <tr><th>要素</th><th>人間でいうと</th><th>役割</th></tr>
        <tr><td>センサ</td><td>目・耳・皮膚</td><td>環境を感じ取る</td></tr>
        <tr><td>制御器</td><td>脳</td><td>どう動くか決める</td></tr>
        <tr><td>アクチュエータ</td><td>筋肉</td><td>実際に動く</td></tr>
      </table>
    </div>
    <div class="blk"><h3>ポイント</h3><p>この3つが揃って初めて「自律的に動く」ことができます。Unitree Go2 もこの構成です。</p></div>
  `,
  media: [
    {type:'video', q:'Unitree Go2 quadruped robot', cap:'四足歩行ロボットGo2の動き'}
  ],
  related: ['actuator','quadruped','imu']
},

'link': {
  prereq: ['robot'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ロボットの<b>「骨」にあたる、硬くて変形しない部品</b>。これらが関節でつながってロボットの体になります。</p></div>
    <div class="blk"><h3>たとえると</h3><p>人間の腕でいう<b>上腕の骨・前腕の骨</b>。骨（リンク）と関節（ジョイント）が交互につながって腕や脚が作られます。</p></div>
  `,
  media: [
    {type:'svg', cap:'リンク（骨）とジョイント（関節）', svg:`<svg viewBox="0 0 400 130"><rect x="40" y="55" width="110" height="16" rx="8" fill="#38bdf8"/><rect x="200" y="55" width="110" height="16" rx="8" fill="#38bdf8"/><circle cx="175" cy="63" r="12" fill="none" stroke="#fb923c" stroke-width="3"/><text x="95" y="95" text-anchor="middle" fill="#38bdf8" font-size="11">リンク</text><text x="255" y="95" text-anchor="middle" fill="#38bdf8" font-size="11">リンク</text><text x="175" y="100" text-anchor="middle" fill="#fb923c" font-size="11">ジョイント</text></svg>`}
  ],
  related: ['joint','robot','dof']
},

'joint': {
  prereq: ['robot','link'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>リンク（骨）どうしをつなぐ<b>「関節」</b>。回ったり伸び縮みしたりして、ロボットに動きを生みます。</p></div>
    <div class="blk"><h3>主な種類</h3><p><b>回転関節</b>（肘のように回る）と<b>直動関節</b>（引き出しのように真っ直ぐ伸びる）が代表的。歩行ロボットの脚はほぼ回転関節でできています。</p></div>
    <div class="blk"><h3>関連</h3><p>関節をいくつ動かせるかが <a class="tlink" href="term.html?id=dof">自由度（DOF）</a> です。Go2は1脚3関節×4脚＝12関節。</p></div>
  `,
  media: [],
  related: ['link','dof','actuator']
},

'actuator': {
  prereq: ['robot','joint'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ロボットの<b>「筋肉」</b>。電気や油圧のエネルギーを、関節を動かす力に変える部品です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>人間が筋肉を縮めて腕を曲げるように、ロボットは<b>モータ（アクチュエータ）を回して関節を動かし</b>ます。歩行ロボットでは高性能モータが使われます。</p></div>
    <div class="blk"><h3>関連</h3><p>近年の脚ロボットは応答が速く力も出せる <a class="tlink" href="term.html?id=qdd">QDD（準ダイレクトドライブ）</a> という方式のアクチュエータが主流です。</p></div>
  `,
  media: [
    {type:'video', q:'robot actuator motor quadruped joint', cap:'ロボットのモータ駆動'}
  ],
  related: ['joint','torque','qdd']
},

'end-effector': {
  prereq: ['robot','link'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ロボットアームの<b>「手先」</b>。物を掴むグリッパや、溶接トーチ・ドリルなどの道具がここに付きます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>人間の腕の先にある<b>「手」</b>にあたる部分。作業内容に応じて手（道具）を付け替えられるのがロボットの強みです。</p></div>
    <div class="blk"><h3>例</h3><p>溶接ロボットなら溶接トーチ、物流ロボットなら吸着パッドがエンドエフェクタになります。</p></div>
  `,
  media: [
    {type:'video', q:'robot gripper end effector grasping', cap:'グリッパで物を掴む様子'}
  ],
  related: ['grasping','welding-robot','mobile-manip']
},

'dof': {
  prereq: ['robot','joint'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>ロボットが独立して動かせる「軸の数」</b>。多いほど複雑で器用な動きができます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>人間の腕は肩・肘・手首で多方向に動かせます。この<b>「動かせる方向の数」が自由度</b>。数が多いほど、狭い場所でも手先を自在に運べます。</p></div>
    <div class="blk"><h3>具体例</h3><p>産業用アームは6自由度が定番。Unitree Go2 は脚が12自由度（3×4脚）で、不整地でも姿勢を保てます。</p></div>
  `,
  media: [],
  related: ['joint','quadruped','ik']
},

'torque': {
  prereq: ['actuator'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「回す力」の大きさ</b>。関節をどれだけ強く回せるかを表し、単位はN·m（ニュートンメートル）です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>固いボルトを回すとき、長いレンチほど楽に回せます。あの<b>「回転させる力の強さ」がトルク</b>。重いロボットを支え、跳ぶにも大きなトルクが要ります。</p></div>
    <div class="blk"><h3>ロボットでは</h3><p>強化学習では、ポリシーが各関節への<a class="tlink" href="term.html?id=torque-ctrl">トルク</a>や目標角度を出力して体を動かします。</p></div>
  `,
  media: [
    {type:'svg', cap:'回転軸まわりの力＝トルク', svg:`<svg viewBox="0 0 400 140"><circle cx="200" cy="70" r="10" fill="#fb923c"/><line x1="200" y1="70" x2="320" y2="70" stroke="#38bdf8" stroke-width="4"/><path d="M320,70 a40,40 0 0 1 -15,30" fill="none" stroke="#4ade80" stroke-width="3" marker-end="url(#e)"/><text x="260" y="60" text-anchor="middle" fill="#38bdf8" font-size="11">アーム</text><text x="200" y="110" text-anchor="middle" fill="#fb923c" font-size="11">回転軸</text><defs><marker id="e" markerWidth="8" markerHeight="8" refX="4" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#4ade80"/></marker></defs></svg>`}
  ],
  related: ['actuator','torque-ctrl','pd']
},

'gain': {
  prereq: ['robot'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>制御の<b>「効き具合（強さ）」を決めるつまみ</b>。大きいほど目標へ素早く・強く反応しますが、強すぎるとガタガタ振動します。</p></div>
    <div class="blk"><h3>たとえると</h3><p>車のハンドルの敏感さ。<b>敏感（高ゲイン）すぎるとフラつき、鈍感（低ゲイン）すぎると曲がりきれない</b>。ちょうど良い調整が大事です。</p></div>
    <div class="blk"><h3>関連</h3><p>後で学ぶ <a class="tlink" href="term.html?id=pd">PD制御</a> の Kp・Kd がまさにこのゲイン。歩行ロボットの硬さ・柔らかさを左右します。</p></div>
  `,
  media: [],
  related: ['pd','pid','impedance']
},

'fk': {
  prereq: ['joint','dof'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「各関節を何度曲げたら、手先がどこに来るか」を計算すること</b>。関節の角度 → 手先の位置、という向きの計算です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>肘を90度・手首をまっすぐにしたら、手はどの位置に来る？——と<b>角度から先端位置を求める</b>のが順運動学。答えは必ず一つに決まります。</p></div>
    <div class="blk"><h3>逆との対比</h3><p>逆向き（手先位置→関節角度）は <a class="tlink" href="term.html?id=ik">逆運動学（IK）</a> といい、こちらは答えが複数あって難しくなります。</p></div>
  `,
  media: [
    {type:'svg', cap:'関節角度 → 手先位置（順運動学）', svg:`<svg viewBox="0 0 400 150"><circle cx="80" cy="110" r="8" fill="#fb923c"/><line x1="80" y1="110" x2="180" y2="60" stroke="#38bdf8" stroke-width="4"/><circle cx="180" cy="60" r="7" fill="#fb923c"/><line x1="180" y1="60" x2="300" y2="80" stroke="#38bdf8" stroke-width="4"/><circle cx="300" cy="80" r="9" fill="#4ade80"/><text x="300" y="105" text-anchor="middle" fill="#4ade80" font-size="11">手先位置</text><text x="110" y="135" text-anchor="middle" fill="#94a3b8" font-size="10">角度が分かれば位置が決まる</text></svg>`}
  ],
  related: ['ik','jacobian','dof']
},

'ik': {
  prereq: ['fk'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「手先をここに置きたい。では各関節を何度曲げればいい？」を逆算すること</b>。順運動学の逆向きです。</p></div>
    <div class="blk"><h3>たとえると</h3><p>コップに手を伸ばすとき、人は無意識に肩・肘・手首の角度を決めています。あの<b>「ゴールの位置から関節角度を求める」</b>計算が逆運動学。曲げ方が何通りもあり得るので難しい問題です。</p></div>
    <div class="blk"><h3>なぜ重要か</h3><p>「この位置を溶接して」と指示するには、IKで各関節角度に変換する必要があります。アーム制御の基本技術です。</p></div>
  `,
  media: [],
  related: ['fk','jacobian','motion-plan']
},

'jacobian': {
  prereq: ['fk','ik'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「関節をこう動かしたら、手先がどの向きにどれだけ動くか」を結ぶ変換表（行列）</b>。速度どうしの橋渡しをします。</p></div>
    <div class="blk"><h3>たとえると</h3><p>ハンドルを少し回すとタイヤがどれだけ向きを変えるか——その<b>「入力の動きと出力の動きの比率」</b>をまとめたものがヤコビアン。手先を狙った方向へ滑らかに動かすのに使います。</p></div>
    <div class="blk"><h3>役割</h3><p>逆運動学を解く計算や、力の制御にも登場する、ロボット工学の超重要ツールです。</p></div>
  `,
  media: [],
  related: ['fk','ik','impedance']
},

'pd': {
  prereq: ['gain','torque'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>最も基本的な制御方法。<b>「目標とのズレ（P）」と「ズレが縮まる勢い（D）」の2つを見て、出す力を決めます。</b></p></div>
    <div class="blk"><h3>たとえると</h3><p>ドアをそっと閉めるとき、<b>遠いほど強く押し（P）、近づいたらブレーキをかけて（D）バタンと閉めない</b>。この2つの調整がPD制御です。</p></div>
    <div class="blk"><h3>ロボットRLでは</h3><p>歩行ポリシーは多くの場合、各関節の「目標角度」を出力し、それを実際の力に変えるのがこのPD制御。Kp（硬さ）とKd（粘り）という<a class="tlink" href="term.html?id=gain">ゲイン</a>で調整します。</p></div>
  `,
  media: [
    {type:'svg', cap:'目標へのズレ(P)と勢い(D)で力を決める', svg:`<svg viewBox="0 0 400 140"><line x1="40" y1="70" x2="360" y2="70" stroke="#475569"/><circle cx="120" cy="70" r="9" fill="#38bdf8"/><line x1="300" y1="50" x2="300" y2="90" stroke="#4ade80" stroke-width="3"/><text x="120" y="100" text-anchor="middle" fill="#38bdf8" font-size="10">現在</text><text x="300" y="110" text-anchor="middle" fill="#4ade80" font-size="10">目標</text><line x1="135" y1="70" x2="285" y2="70" stroke="#fb923c" stroke-dasharray="5" marker-end="url(#f)"/><text x="210" y="60" text-anchor="middle" fill="#fb923c" font-size="10">ズレ＝Pで押す</text><defs><marker id="f" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#fb923c"/></marker></defs></svg>`}
  ],
  related: ['pid','gain','pd-target']
},

'pid': {
  prereq: ['pd'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>PD制御に<b>「ずっと残る小さなズレを消すための積分項（I）」を足したもの</b>。最も普及している制御方式です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>エアコンが設定温度に「あと少し」で届かないとき、<b>その小さな差を時間をかけて積み上げて完全に埋める</b>のがI（積分）の働き。PだけDだけでは消えない定常的なズレを取り除きます。</p></div>
    <div class="blk"><h3>P・I・Dの役割</h3>
      <table class="cmp">
        <tr><th>項</th><th>見るもの</th><th>役割</th></tr>
        <tr><td>P</td><td>今のズレ</td><td>大きく外れたら強く戻す</td></tr>
        <tr><td>I</td><td>ズレの蓄積</td><td>残った小さなズレを消す</td></tr>
        <tr><td>D</td><td>ズレの変化</td><td>行き過ぎ・振動を抑える</td></tr>
      </table>
    </div>
  `,
  media: [],
  related: ['pd','gain']
},

'torque-ctrl': {
  prereq: ['torque','pd'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>関節に<b>「出す力（トルク）」を直接指令する</b>制御方式。位置ではなく力そのものを指定します。</p></div>
    <div class="blk"><h3>たとえると</h3><p>「腕をここへ動かせ」（位置指令）ではなく、「この強さで押せ」（力指令）と命じる感じ。<b>柔らかく・素早く・衝撃に強い</b>動きが作れます。</p></div>
    <div class="blk"><h3>なぜ歩行ロボットで重要か</h3><p>着地の衝撃を逃がしたり、不整地に脚を優しく合わせたりするには、位置より力の制御が向いています。逆駆動性の高い <a class="tlink" href="term.html?id=qdd">QDD</a> モータと相性抜群です。</p></div>
  `,
  media: [],
  related: ['torque','impedance','qdd']
},

'impedance': {
  prereq: ['torque-ctrl','gain'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>ロボットの<b>「硬さ・柔らかさ」を自在に調整する</b>制御方式。バネとダンパーのような振る舞いを作り込みます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>同じ腕でも、重い物を支える時は硬く、人と握手する時は柔らかく——と<b>状況に応じて手応えを変える</b>のがインピーダンス制御。力と動きの関係そのものを設計します。</p></div>
    <div class="blk"><h3>用途</h3><p>人と触れ合う協働ロボットや、部品をはめ込む接触の多い作業で安全・確実に働くために使われます。</p></div>
  `,
  media: [],
  related: ['torque-ctrl','gain','contact-rich']
},

'holonomic': {
  prereq: ['dof'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p>移動の<b>「制約のかかり方」による分類</b>。どの方向にも自由に動けるのが<b>ホロノミック</b>、動ける向きに制限があるのが<b>非ホロノミック</b>です。</p></div>
    <div class="blk"><h3>たとえると</h3><p><b>ホロノミック</b>＝買い物カート（その場で横にもスッと動ける）。<b>非ホロノミック</b>＝自動車（真横には動けず、ハンドルを切って前進しないと寄せられない）。</p></div>
    <div class="blk"><h3>なぜ大事か</h3><p>非ホロノミックなロボットは経路の作り方が難しくなります。車輪型ロボットの設計や経路計画で重要な区別です。</p></div>
  `,
  media: [],
  related: ['dof','auto-nav','path-plan']
},

'legged': {
  prereq: ['robot','joint'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>車輪ではなく「脚」で移動するロボットの総称</b>。階段やがれきなど、車輪では進めない悪路に強いのが最大の長所です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>車輪は舗装路では速いが、段差や砂利で止まってしまう。<b>動物のように脚で一歩ずつ踏む</b>ことで、人が歩ける場所ならどこへでも行けます。</p></div>
    <div class="blk"><h3>種類</h3><p>脚の数で <a class="tlink" href="term.html?id=biped">二足</a>・<a class="tlink" href="term.html?id=quadruped">四足</a> などに分かれます。造船・建設など過酷な現場での活躍が期待されています。</p></div>
  `,
  media: [
    {type:'video', q:'legged robot rough terrain walking', cap:'脚ロボットが悪路を歩く動画'}
  ],
  related: ['biped','quadruped','locomotion']
},

'biped': {
  prereq: ['legged'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>2本脚で歩くロボット</b>。人間と同じ構造のため、人間社会の環境（階段・ドア・道具）にそのまま入り込めます。</p></div>
    <div class="blk"><h3>難しさ</h3><p>常に倒れそうなのを動的にバランスを取り続ける必要があり、<b>制御が非常に難しい</b>。だからこそ強化学習が威力を発揮する分野です。</p></div>
    <div class="blk"><h3>例</h3><p>Agility Robotics の Digit（物流向け）や、各社のヒューマノイドが代表例です。</p></div>
  `,
  media: [
    {type:'video', q:'bipedal robot walking balance', cap:'二足歩行ロボットの歩行'}
  ],
  related: ['legged','humanoid','locomotion']
},

'quadruped': {
  prereq: ['legged'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>4本脚で歩くロボット</b>。犬のような形で、二足より安定し、車輪より悪路に強いバランスの良さが人気です。</p></div>
    <div class="blk"><h3>なぜ研究で人気か</h3><p>転びにくく頑丈で、価格も下がってきたため、<b>Physical AIの実験プラットフォームの定番</b>。Unitree Go2 はその代表格です。</p></div>
    <div class="blk"><h3>当社との関係</h3><p>造船溶接用の四足歩行ロボットの開発でも、まさにこのカテゴリの機体（Go2など）が使われます。</p></div>
  `,
  media: [
    {type:'video', q:'Unitree Go2 quadruped robot dog', cap:'四足歩行ロボット Go2'}
  ],
  related: ['legged','robot','gait']
},

'humanoid': {
  prereq: ['biped'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>頭・胴・腕・脚を持つ「人型」ロボット</b>。人間用に作られた世界（工具・車・建物）をそのまま使えるのが狙いです。</p></div>
    <div class="blk"><h3>なぜ人型なのか</h3><p>世界は人間の体に合わせて作られています。<b>人型なら専用設備なしに既存の現場へ投入</b>できる——これが各社が人型に挑む理由です。</p></div>
    <div class="blk"><h3>例</h3><p>Tesla Optimus、Boston Dynamics Atlas、Figure 02、Unitree H1/G1 などが有名です。</p></div>
  `,
  media: [
    {type:'video', q:'humanoid robot Tesla Optimus Figure', cap:'最新ヒューマノイドの動き'}
  ],
  related: ['biped','cerebral','whole-body-ctrl']
},

'mobile-manip': {
  prereq: ['robot','end-effector'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>「動く台車」＋「アーム」を組み合わせたロボット</b>。移動して、その場で物を掴んだり作業したりできます。</p></div>
    <div class="blk"><h3>たとえると</h3><p>掃除機ロボットに腕を付けたようなもの。<b>広い範囲を動き回りながら、手で作業もする</b>——倉庫のピッキングなどで活躍します。</p></div>
    <div class="blk"><h3>難しさ</h3><p>移動とアーム操作を同時に協調させる必要があり、後で学ぶ <a class="tlink" href="term.html?id=loco-manip">ロコマニピュレーション</a> という研究テーマにつながります。</p></div>
  `,
  media: [],
  related: ['end-effector','loco-manip','grasping']
},

'uav': {
  prereq: ['robot'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>人が乗らない飛行ロボット＝ドローン</b>。空から移動・撮影・点検・運搬を行います。</p></div>
    <div class="blk"><h3>たとえると</h3><p>空飛ぶ自律ロボット。<b>地上を進めない場所（屋根・橋・災害現場）へ素早く到達</b>できるのが強み。点検・測量で広く使われます。</p></div>
  `,
  media: [
    {type:'video', q:'autonomous drone UAV inspection', cap:'自律ドローンの飛行'}
  ],
  related: ['robot','inspection-robot','auto-nav']
},

'cobot': {
  prereq: ['robot'],
  long: `
    <div class="blk"><h3>ひとことで</h3><p><b>人間のすぐ隣で安全に働けるよう設計されたロボット</b>。Collaborative（協働）Robot の略です。</p></div>
    <div class="blk"><h3>たとえると</h3><p>従来の産業ロボットは「危険だから柵で囲う」のが常識でした。協働ロボットは<b>人にぶつかると即座に止まる・力を抜く</b>仕組みで、柵なしで人と並んで作業できます。</p></div>
    <div class="blk"><h3>支える技術</h3><p>接触を検知して優しく反応する <a class="tlink" href="term.html?id=impedance">インピーダンス制御</a> や力センサが安全性を支えています。</p></div>
  `,
  media: [
    {type:'video', q:'collaborative robot cobot human working', cap:'人と協働するロボット'}
  ],
  related: ['impedance','hri','force-sensor']
}

};
