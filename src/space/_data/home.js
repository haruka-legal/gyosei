// 宇宙サイトのトップページの文章（日本語・英語）。
// ページの形（デザイン・構成）は _includes/partials/home.njk の1か所だけ。文章はここで言語ごとに管理します。
// 日本語版 = index.njk（/space/）、英語版 = en/index.njk（/space/en/）
const site = require("./site.js");
const A = (href, text, ext) =>
  `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""} style="color:var(--blue);font-weight:700">${text}</a>`;

module.exports = {
  ja: {
    hero: {
      title: "宇宙を目指す<br>者たちへ。",
      sub: "宇宙ビジネスの許認可・外国人雇用支援",
      items: ["宇宙産業への新規参入", "海外からの技術者・研究者の受入れ", "事業拡大に伴う行政手続き など"],
      msg: "遥か行政書士事務所は、<br>宇宙を目指す企業の挑戦を支えます。",
      cta: "お問い合わせ",
      more: "業務内容を見る",
      credit: "画像：NASA",
    },
    worries: {
      title: "このようなお悩みはありませんか？",
      desc: "事業の構想段階からご相談いただけます。",
      tabs: [
        {
          key: "domestic",
          label: '国内の宇宙関連企業・<br class="sp-only">スタートアップ',
          items: [
            "人工衛星を打ち上げる予定だが、どの許可がいつまでに必要かわからない",
            "ロケットの試験打上げを計画している。宇宙活動法の改正で何が変わるのか知りたい",
            "地球観測衛星のデータを扱う事業を始めたい。衛星リモートセンシング法の手続が不安",
            "衛星や地上局の電波の手続を、何から進めればよいかわからない",
            "部品や技術を海外に出すときに、輸出の許可が必要か確認したい",
            "海外から技術者・研究者を採用したいが、在留資格の手続がわからない",
          ],
        },
        {
          key: "overseas",
          label: '日本に進出したい<br class="sp-only">海外の宇宙関連企業',
          items: [
            "日本に拠点を設けたいが、会社設立と在留資格の手続の流れを知りたい",
            "日本の射場や地上局を使いたい。日本でどのような許可が必要か確認したい",
            "本国の社員を日本の拠点に派遣したい（企業内転勤など）",
            "日本の宇宙関連企業との協業にあたり、必要な行政手続を整理したい",
            "日本語での申請書類の作成や、行政機関とのやり取りを任せたい",
            "英語で、メールやチャットで相談したい",
          ],
        },
      ],
      cta: "まずは無料でお問い合わせ",
      ctaHref: site.lineUrl,
      ctaExt: true,
    },
    market: {
      title: "拡大する宇宙ビジネス",
      desc: "宇宙は、国の研究開発の場から、民間企業が競い合う成長市場へと変わりつつあります。",
      cards: [
        { label: "世界の宇宙経済（2025年）", num: "6,860<span>億ドル</span>", text: "前の年から12%増え、過去最高を更新しました。このうち民間の商業分野が大きな割合を占めています。", src: "出典：Space Foundation「The State of the Global Space Economy」（2026年7月）" },
        { label: "世界の宇宙経済の予測（2035年）", num: "1.8<span>兆ドル</span>", text: "2023年の6,300億ドルから、約3倍に拡大すると予測されています。成長の速さは世界のGDPのおよそ2倍です。", src: "出典：世界経済フォーラム・McKinsey &amp; Company「Space: The $1.8 Trillion Opportunity for Global Economic Growth」（2024年4月）" },
        { label: "日本の宇宙産業の目標", num: '4兆円<span class="market-arrow">→</span>8兆円', text: "2020年に4兆円だった市場を、2030年代の早い時期に2倍の8兆円に広げることが国の目標です。内閣府の試算では、2040年に約15兆円とされています。", src: "出典：宇宙基本計画（2023年6月閣議決定）、内閣府調査（2025年）" },
      ],
      note: "市場が広がるほど、新しく宇宙に関わる企業も増えていきます。許可や認定、電波、輸出管理、海外の人材の受け入れなど、事業を始めるときに必要な手続も増えていきます。",
    },
    features: {
      title: "当事務所の特徴",
      items: [
        { title: "許認可と在留資格を、ひとつの窓口で", body: "事業の許可・認定と、海外から迎える技術者や経営者の在留資格。別々に依頼しがちな手続を、まとめてご相談いただけます。" },
        { title: "海外の企業にも、英語の文章で対応", body: "英語でのやり取りは、メール・WhatsApp・LINEなどの文章で承ります。時差のある海外の企業とも、記録の残る形で進められます。" },
        { title: "前例の少ない手続も、一緒に考えます", body: "民間の宇宙ビジネスは、まだ答えが決まっていない手続も多い分野です。「この計画にはどの手続が必要か」「いつから準備すればよいか」といった構想段階から、法令を確かめながら一緒に解決策を探します。" },
        { title: "24時間受付、すばやくお返事", body: "LINE・WhatsApp・お問い合わせフォームは24時間受付。原則24時間以内にお返事します。" },
      ],
    },
    services: {
      title: "業務内容",
      desc: "宇宙ビジネスに関わる許可・認定から、海外の人材と企業の受け入れまで。",
      items: [
        { name: "ロケットの打上げ・人工衛星の管理の許可", desc: "宇宙活動法に基づく打上げの許可、人工衛星の管理の許可、ロケットの型式認定・打上げ施設の適合認定などの申請をお手伝いします。" },
        { name: "衛星リモートセンシングの許可・認定", desc: "地球観測衛星の装置を国内から操作する場合の使用許可や、衛星の観測データ（記録）を扱う事業者の認定の申請をお手伝いします。" },
        { name: "衛星・地上局の無線局の免許", desc: "人工衛星と通信する地上局（地球局）や、衛星に設ける無線局（人工衛星局）の免許申請など、電波法の手続をお手伝いします。" },
        { name: "輸出管理（外為法）の手続", desc: "人工衛星やロケットの部品・技術を海外へ出す場合や、外国の技術者に技術を提供する場合の、輸出許可・役務取引許可の申請をお手伝いします。" },
        { name: "外国人技術者・研究者の在留資格", desc: "海外から技術者や研究者を採用する場合の「技術・人文知識・国際業務」「高度専門職」などの在留資格の手続をお手伝いします。" },
        { name: "海外の宇宙関連企業の日本進出", desc: "日本での会社設立（定款の作成）、経営者の「経営・管理」、社員を派遣する「企業内転勤」の在留資格など、進出に必要な手続をお手伝いします。" },
      ],
      note: "ロケットや人工衛星の設計、安全性の評価など、技術的な判断が必要な部分は、事業者さまの技術担当の方が作成する資料や評価結果をもとに、行政手続に必要な書類の準備を進めます。",
      limitTitle: "行政書士が対応できない業務について",
      limitBody: "法律上の紛争や契約交渉は弁護士、会社の登記は司法書士、税務は税理士の業務です。これらが必要な場合は、その旨をお伝えし、専門家へご相談いただけるようご案内します。",
    },
    law: {
      title: "宇宙ビジネスに関わる主な法律と手続",
      desc: "事業の内容によって、関わる法律と窓口になる行政機関が変わります。",
      head: ["法律", "主な手続", "窓口"],
      rows: [
        ["宇宙活動法", "ロケットの打上げの許可、人工衛星の管理の許可、ロケットの型式認定、打上げ施設の適合認定", "内閣府"],
        ["衛星リモートセンシング法", "衛星リモートセンシング装置の使用の許可、衛星リモートセンシング記録を取り扱う者の認定", "内閣府"],
        ["電波法", "人工衛星局・地球局などの無線局の免許", "総務省"],
        ["外国為替及び外国貿易法（外為法）", "貨物の輸出許可、技術の提供（役務取引）の許可", "経済産業省"],
        ["出入国管理及び難民認定法（入管法）", "外国人技術者・研究者・経営者などの在留資格の手続", "出入国在留管理庁"],
      ],
      note: "このほか、事業の内容によって別の許可や届出が必要になる場合があります。必要な手続は、事業計画を伺ったうえでご案内します。",
      newsLabel: "2026年6月 宇宙活動法の改正",
      news: [
        "2026年6月17日に宇宙活動法の改正法が公布されました。改正部分は、公布の日から1年以内に施行されます。",
        "今回の改正では、ダミーの搭載物を載せた開発段階の試験打上げなど、人工衛星の搭載や分離を伴わないロケットの打上げも許可の対象に加わります。法律の名前も「宇宙ロケットの打上げ及び特定人工衛星の管理に関する法律」に変わります。",
        "現在、施行規則や審査基準、ガイドラインの改正に向けた検討も進んでいます。当事務所では、こうした改正の動きを踏まえて、事業計画に合わせた手続の準備をお手伝いします。",
      ],
    },
    flow: {
      title: "ご相談から受任までの流れ",
      desc: "はじめての方も、お気軽にご連絡ください。",
      steps: [
        {
          title: "LINE・WhatsApp・お問い合わせフォームよりご連絡",
          body: `<p class="flow-text">お問い合わせと初回のご相談は無料です。以下のいずれかからご連絡ください。</p>
          <ul class="flow-list"><li>${A(site.lineUrl, "LINE", true)}</li><li>${A(site.whatsappUrl, "WhatsApp", true)}（英語の方はこちらが便利です）</li><li>${A("#contact", "お問い合わせフォーム")}</li></ul>
          <p class="flow-text">事業の内容、計画の時期、ご相談になりたい手続など、わかる範囲でお知らせください。</p>
          <p class="flow-note">※ この段階では正式な回答・判断は行っておりません</p>`,
        },
        {
          title: "内容確認",
          body: `<p class="flow-text">いただいた内容をもとに、以下を確認いたします。</p>
          <ul class="flow-list"><li>当事務所で対応できる内容か</li><li>契約交渉・登記・税務など、他の専門家の対応が必要な内容が含まれていないか</li></ul>`,
        },
        {
          title: "調査・回答プラン",
          price: "10,000円〜",
          body: `<p class="flow-text">事業計画や資料を確認し、必要になる手続・提出先・準備の時期などを整理してご案内いたします。必要に応じて、オンライン会議（Google Meet・Zoom）やお電話で追加の確認を行う場合があります（ビデオ通話・お電話は日本語のみ）。</p>
          <div class="flow-notes"><p>※ 本プランは事前決済制となります</p><p>※ 内容に応じて個別見積となる場合があります（ご依頼前に金額をお伝えします）</p><p>※ 当事務所で対応困難と判断した場合は返金いたします</p><p>※ 優先対応をご希望の場合は、10,000円〜の追加料金がかかります（対応可能な場合に限ります）</p></div>`,
        },
        {
          title: "正式受任",
          final: true,
          body: `<p class="flow-text">申請書類の作成などをご希望の場合は、業務の範囲・期間・費用をご案内したうえで、正式にご依頼を承ります。</p>
          <p class="flow-text" style="color:var(--text-mid);font-size:14px;margin-top:8px;">調査結果をお送りした日から3か月以内に同じ案件を正式にご依頼いただいた場合は、調査・回答プランの料金のうち5,000円を当事務所の報酬から差し引きます。</p>
          <div class="flow-infobox"><div class="flow-infobox-label">ご確認事項</div><ul class="flow-list"><li>正確なご案内のため、ご回答までお時間をいただく場合があります</li><li>内容に応じて追加の資料をお願いする場合があります</li><li>継続的な無料相談は承っておりません</li></ul></div>`,
        },
      ],
      ctaMain: { label: "LINEで相談する", href: site.lineUrl, ext: true },
      ctaSub: "フォームで相談する",
    },
    fees: {
      title: "料金のご案内",
      desc: "事業の内容と業務の範囲に応じて、お引き受けする前にお見積りします。",
      head: ["業務", "料金"],
      groups: [
        { title: "ご相談・調査", rows: [["初回のご相談（お話を伺い、必要になりそうな手続と費用の目安をご案内）", "無料"], ["調査・回答プラン（資料を確認して、必要な手続・準備の時期などを整理）", "¥10,000〜"]] },
        { title: "許認可・在留資格の手続", rows: [["宇宙活動法の許可・認定の申請", "お見積り"], ["衛星リモートセンシング法の許可・認定の申請", "お見積り"], ["無線局の免許申請", "お見積り"], ["輸出許可・役務取引許可の申請", "お見積り"], ["外国人技術者・研究者・経営者の在留資格", `<a href="${site.internationalUrl}#fees" style="color:var(--blue);text-decoration:underline">ビザの料金表</a>`]] },
      ],
      note: `<strong>【共通事項】</strong><br>
      ・料金：表示の金額が報酬のお支払い総額です（消費税はかかりません）<br>
      ・お支払い：報酬は業務に着手する前にお支払いいただきます（銀行振込）。振込先はお見積り・請求書でご案内します<br>
      ・別途実費：官公署に支払う手数料・証明書の取得費用・郵送料・翻訳を外部に依頼する場合の費用など（事前にお見積りします）<br>
      ・海外からのお支払い：送金手数料はご依頼者さまのご負担となります<br>
      ・訪問の費用：オンライン・永田町の面談室でのご相談は不要です。訪問の場合、東京都内は交通費の実費、東京都外は交通費の実費と日当、日帰りが難しい遠方・海外は宿泊費の実費もいただきます（事前にお見積りします）`,
    },
    articles: {
      title: "お役立ち記事",
      desc: "宇宙ビジネスに関わる法律や手続を、はじめての方にもわかりやすく解説します。",
      more: "過去の記事はこちら",
      empty: "記事は準備中です。",
    },
    profile: {
      title: "代表挨拶",
      name: "岸 はるか",
      role: "遥か行政書士事務所 代表行政書士",
      reg: `${site.representative.association} 所属　登録番号 第${site.representative.registrationNumber}号`,
      photoAlt: "岸はるか 代表行政書士 遥か行政書士事務所",
      body: `はじめまして。代表の岸です。<br><br>
          宇宙ビジネスは、ロケットや人工衛星の技術だけで成り立っているわけではありません。打上げや衛星の運用の許可、電波の免許、輸出の管理、そして海外から迎える技術者の在留資格。多くの行政手続が、その挑戦を支えています。<br><br>
          日本の宇宙開発には、1955年のペンシルロケットの発射実験から数えて70年以上の歴史があります。けれども長いあいだ、それは国や一部の大企業が担うもので、民間のビジネスとして広く知られてきたわけではありません。民間の企業が次々と参入し、宇宙が「ビジネスの場」として注目されるようになったのは近年のことです。2026年には宇宙活動法が改正され、審査の基準もいまの時代に合わせて整えられている途中にあります。前例の少ない手続も多く、この分野を専門に扱う行政書士もまだ多くありません。<br><br>
          だからこそ、最初から「できる・できない」と線を引くことはしません。事業者さまのお話を伺い、法令や行政機関の情報を一つずつ確かめながら、どの手続が必要で、どう進めればよいのかを一緒に考えます。答えが用意されていない課題にも、一緒に解決策を見つけていきましょう。<br><br>
          当事務所は、外国人の在留資格を中心とする国際業務に取り組んでいます。国内の事業者さまにも、日本に進出する海外の企業さまにも、手続の面から事業を支える存在でありたいと思っています。<br><br>
          技術の挑戦に集中していただけるよう、誠実にお手伝いしてまいります。`,
      quoteLabel: "事務所名「遥か」に込めた思い",
      quote: `「はるか」は、私自身の名前でもあります。<em>両親から「広い心を持った子に」という願いを込めてつけてもらいました。</em>遠くまで広がる海や大地、そして宇宙。「遥か」という言葉には、果てしない広がりを感じさせるものがあり、私はこの言葉をとても気に入っています。<br><br>
          受け継いだものを大切にしながら、人と人、過去と未来をつなぐ。受け継ぎ、つなぎ、遥か未来へ。それが、遥か行政書士事務所の理念です。`,
    },
    access: {
      title: "事務所案内",
      rows: [
        ["事務所名", `遥か行政書士事務所<br><span style="font-size:14px;color:var(--text-light)">HARUKA Gyoseishoshi Office</span>`],
        ["代表", `行政書士　岸 はるか<br><span style="font-size:14px;color:var(--text-light)">${site.representative.association} 所属　登録番号 第${site.representative.registrationNumber}号</span>`],
        ["所在地", site.address],
        ["対応エリア", `千代田区の神保町・御茶ノ水を拠点に、日本全国・海外からのご相談を承ります。<br><br>ご相談は、次の3つの方法から選べます。<br>
        ・オンライン（全国・海外から。英語は文章でのやり取りのみ）<br>
        ・永田町駅近くの面談室で対面（他社オフィスの一室をお借りしています。事前予約制）<br>
        ・ご指定の場所へ訪問（射場・事業所など。遠方・海外もご相談ください）<br>
        <span style="font-size:14px;color:var(--text-light)">訪問の場合は、交通費などの実費を別途いただきます（くわしくは<a href="#fees">料金</a>をご覧ください）。</span>`],
        ["営業時間・連絡先", `LINE・WhatsApp・お問い合わせフォーム：24時間365日受付<br>
        <span style="font-size:14px;color:var(--text-light)">（原則24時間以内に返信いたします）</span><br>
        メール：<a href="mailto:info@haruka-legal.com" style="color:inherit;text-decoration:underline;text-underline-offset:3px">info@haruka-legal.com</a>`],
        ["ホームページ", `<a href="https://haruka-legal.com/" style="color:inherit;text-decoration:underline;text-underline-offset:3px">https://haruka-legal.com/</a><br>
        <span style="font-size:14px;color:var(--text-light)">（国際業務・相続・風俗営業許可・宇宙ビジネス支援の各サイトの入口です）</span>`],
      ],
      cta: { label: "無料でお問い合わせ", href: site.lineUrl },
    },
    faqTitle: "よくあるご質問",
    faqDesc: "お問い合わせ前にご確認ください。",
    faq: [
      { q: "会社設立前や、事業の構想段階でも相談できますか？", a: "はい。事業を始める前に、どのような許可や届出が必要になりそうか、いつ頃から準備を始めればよいかを確認するためのご相談もお受けしています。" },
      { q: "ロケットや人工衛星の技術的な書類も作ってもらえますか？", a: "設計や安全性の評価など、技術的な判断が必要な部分は、事業者さまの技術担当の方が作成する資料や評価結果をもとにします。当事務所は、それらの資料を行政手続に必要な形に整理し、申請書類の作成や行政機関とのやり取りをお手伝いします。" },
      { q: "海外の企業からも依頼できますか？", a: "はい。海外の企業からのご相談にも対応しています。英語でのやり取りは、メール・WhatsApp などの文章（テキスト）で承ります。ビデオ通話でのご相談は日本語のみとなります。" },
      { q: "相談は無料ですか？", a: "初回のご相談は無料です。お話を伺い、必要になりそうな手続と費用の目安をご案内します。資料を確認したうえでの個別の調査・回答は「調査・回答プラン」（10,000円〜）となります。" },
      { q: "東京以外の企業でも依頼できますか？", a: "はい。オンラインと郵送で、日本全国・海外からのご相談をお受けしています。射場や事業所など現地へ伺うことも可能です（交通費などの実費は別途いただきます）。" },
      { q: "契約書の作成や登記、税金の相談もできますか？", a: "法律上の紛争や契約交渉は弁護士、会社の登記は司法書士、税務は税理士の業務のため、当事務所では行えません。必要な場合はその旨をお伝えし、専門家へご相談いただけるようご案内します。" },
    ],
    contact: {
      title: "お問い合わせ",
      desc: `<strong>LINE・WhatsApp・フォームから、お気軽にどうぞ。</strong><br>お問い合わせ・初回のご相談は無料です。24時間受付。<br><span style="font-size:14px" lang="en">English inquiries: please contact us via WhatsApp or the form below.</span>`,
      showLine: true,
      lineLabel: "LINEで無料相談",
      formLang: "ja",
      formMode: "",
      noscript: 'フォームを表示できません。<a href="mailto:info@haruka-legal.com">info@haruka-legal.com</a> までメールでご連絡ください。',
      footer: "お問い合わせ後、原則24時間以内にメールにてご返信いたします。",
    },
  },

  en: {
    hero: {
      title: "For Those Who<br>Reach for Space.",
      sub: "Licensing and Immigration Support for Space Businesses in Japan",
      items: ["Entering Japan’s space industry", "Bringing engineers and researchers to Japan", "Regulatory procedures as your business grows"],
      msg: "HARUKA Gyoseishoshi Office supports<br>companies taking on the challenge of space.",
      cta: "Contact Us",
      more: "Our Services",
      credit: "Image: NASA",
    },
    worries: {
      title: "Common Questions We Help With",
      desc: "You can consult us from the earliest planning stage.",
      tabs: [
        {
          key: "overseas",
          label: 'Overseas space companies<br class="sp-only"> entering Japan',
          items: [
            "We want to set up a base in Japan and need to understand how company formation and visas fit together",
            "We plan to use a launch site or ground station in Japan. Which Japanese licenses will we need?",
            "We want to transfer staff from our headquarters to our Japan office (Intra-company Transferee visa)",
            "We are partnering with a Japanese space company and need to map out the required government procedures",
            "We need someone to prepare Japanese-language applications and handle communication with the authorities",
            "We would like to consult in English, by email or chat",
          ],
        },
        {
          key: "domestic",
          label: 'Space companies and<br class="sp-only"> startups in Japan',
          items: [
            "We plan to launch a satellite but are unsure which licenses we need and by when",
            "We are planning a test launch and want to know how the 2026 amendment to the Space Activities Act affects us",
            "We want to start a business using Earth observation data and need guidance on the Remote Sensing Act",
            "We are unsure where to begin with radio licensing for our satellite or ground station",
            "We need to check whether exporting parts or technology requires an export license",
            "We want to hire engineers or researchers from abroad and need help with their visas",
          ],
        },
      ],
      cta: "Contact Us (Free Initial Consultation)",
      ctaHref: "#contact",
      ctaExt: false,
    },
    market: {
      title: "A Growing Space Economy",
      desc: "Space is shifting from a field of government research to a growth market where private companies compete.",
      cards: [
        { label: "Global space economy (2025)", num: "$686<span>billion</span>", text: "Up 12% from the previous year, reaching a record high. Commercial activity accounts for a large share of the total.", src: "Source: Space Foundation, “The State of the Global Space Economy” (July 2026)" },
        { label: "Global space economy forecast (2035)", num: "$1.8<span>trillion</span>", text: "Projected to nearly triple from $630 billion in 2023, growing at roughly twice the rate of global GDP.", src: "Source: World Economic Forum and McKinsey &amp; Company, “Space: The $1.8 Trillion Opportunity for Global Economic Growth” (April 2024)" },
        { label: "Japan’s national target", num: '¥4T<span class="market-arrow">→</span>¥8T', text: "Japan aims to double its space industry from ¥4 trillion in 2020 to ¥8 trillion by the early 2030s. A Cabinet Office estimate puts it at about ¥15 trillion by 2040.", src: "Sources: Basic Plan on Space Policy (Cabinet decision, June 2023); Cabinet Office survey (2025)" },
      ],
      note: "As the market grows, more companies are entering the space sector, and so are the procedures they face: licenses and certifications, radio spectrum, export control and the hiring of international talent.",
    },
    features: {
      title: "Why Work With Us",
      items: [
        { title: "Licensing and visas through a single point of contact", body: "Business licenses and certifications, plus visas for the engineers and executives you bring to Japan. Procedures that are usually handled by separate firms can be coordinated in one place." },
        { title: "Clear written communication in English", body: "We work with overseas clients in English by email, WhatsApp and other written channels. This works well across time zones and leaves a clear record of every exchange." },
        { title: "Working through procedures with few precedents", body: "Commercial space is a field where many procedures have no established answer yet. From the planning stage we check the laws and official guidance with you to identify what is required and when to start preparing." },
        { title: "24-hour intake, fast replies", body: "Messages via WhatsApp, LINE and our contact form are accepted around the clock. We aim to reply within 24 hours." },
      ],
    },
    services: {
      title: "Our Services",
      desc: "From space-related licenses and certifications to bringing international talent and companies to Japan.",
      items: [
        { name: "Launch and spacecraft control licenses", desc: "Applications under Japan’s Space Activities Act: permission for launches, licenses for controlling spacecraft, type certification of launch vehicles and conformity certification of launch sites." },
        { name: "Satellite remote sensing licenses and certification", desc: "Licenses to operate satellite remote sensing instruments from Japan, and certification of businesses that handle satellite remote sensing data." },
        { name: "Radio station licenses for satellites and ground stations", desc: "Radio Act procedures, including licenses for earth stations that communicate with satellites and for space stations on board satellites." },
        { name: "Export control (FEFTA)", desc: "Export licenses for satellite and rocket components, and licenses for providing controlled technology, including to foreign engineers." },
        { name: "Visas for engineers and researchers", desc: "Status of residence for engineers and researchers you hire from abroad, such as “Engineer / Specialist in Humanities / International Services” and “Highly Skilled Professional.”" },
        { name: "Market entry for overseas space companies", desc: "The procedures needed to establish a presence in Japan: preparing the articles of incorporation for a Japanese company, the “Business Manager” visa for executives and the “Intra-company Transferee” visa for seconded staff." },
      ],
      note: "Where technical judgment is required, such as spacecraft and launch vehicle design or safety assessment, we prepare the application documents based on materials and evaluations provided by your engineering team.",
      limitTitle: "Matters outside our scope",
      limitBody: "Under Japanese law, disputes and contract negotiations are handled by attorneys (bengoshi), company registration by judicial scriveners (shiho-shoshi) and tax matters by certified tax accountants (zeirishi). When these are needed we will let you know and refer you to the appropriate professional.",
    },
    law: {
      title: "Key Japanese Laws for Space Businesses",
      desc: "Which laws apply, and which authority you deal with, depends on what your business does.",
      head: ["Law", "Main procedures", "Authority"],
      rows: [
        ["Space Activities Act<br><span style=\"font-size:13px;opacity:.75\">(Act on Launching of Spacecraft, etc. and Control of Spacecraft)</span>", "Launch permission, spacecraft control license, launch vehicle type certification, launch site conformity certification", "Cabinet Office"],
        ["Remote Sensing Act<br><span style=\"font-size:13px;opacity:.75\">(Act on Ensuring Appropriate Handling of Satellite Remote Sensing Data)</span>", "License to use satellite remote sensing instruments, certification of persons handling satellite remote sensing data", "Cabinet Office"],
        ["Radio Act", "Radio station licenses for space stations, earth stations, etc.", "Ministry of Internal Affairs and Communications"],
        ["Foreign Exchange and Foreign Trade Act (FEFTA)", "Export licenses for goods, licenses for providing technology", "Ministry of Economy, Trade and Industry"],
        ["Immigration Control and Refugee Recognition Act", "Status of residence for foreign engineers, researchers, executives and others", "Immigration Services Agency of Japan"],
      ],
      note: "Depending on your business, other licenses or notifications may also be required. We will advise on the necessary procedures after reviewing your business plan.",
      newsLabel: "June 2026: Amendment to the Space Activities Act",
      news: [
        "An amendment to the Space Activities Act was promulgated on June 17, 2026. The amended provisions will take effect within one year of promulgation.",
        "The amendment brings rocket launches that do not carry or separate a satellite, such as development-stage test launches with a dummy payload, within the scope of launch permission. The Act will also be renamed; in Japanese, 宇宙ロケットの打上げ及び特定人工衛星の管理に関する法律 (an official English title has not yet been published).",
        "Revisions to the enforcement regulations, review standards and guidelines are also under discussion. We help clients prepare for the procedures their plans require in light of these changes.",
      ],
    },
    flow: {
      title: "How We Work",
      desc: "Feel free to reach out, even if this is your first time dealing with Japanese procedures.",
      steps: [
        {
          title: "Contact us via WhatsApp, LINE or our contact form",
          body: `<p class="flow-text">Inquiries and the initial consultation are free. Please contact us through any of the following:</p>
          <ul class="flow-list"><li>${A(site.whatsappUrl, "WhatsApp", true)} (recommended for English)</li><li>${A("#contact", "Contact form")}</li><li>${A(site.lineUrl, "LINE", true)}</li></ul>
          <p class="flow-text">Please tell us as much as you can about your business, your timeline and the procedures you are interested in.</p>
          <p class="flow-note">* We do not provide formal answers or opinions at this stage.</p>`,
        },
        {
          title: "Initial review",
          body: `<p class="flow-text">Based on what you send us, we confirm:</p>
          <ul class="flow-list"><li>Whether the matter is within the scope of our practice</li><li>Whether it includes matters that require another professional, such as contract negotiation, company registration or tax</li></ul>`,
        },
        {
          title: "Research and Advice Plan",
          price: "From JPY 10,000",
          body: `<p class="flow-text">We review your business plan and documents and send you a written summary of the procedures required, where to file and when to start preparing. If needed we may follow up by video call (Google Meet or Zoom) or phone; please note that calls are available in Japanese only.</p>
          <div class="flow-notes"><p>* Payment is required in advance.</p><p>* Some matters may require an individual quote, which we will provide before you commit.</p><p>* If we find that we cannot handle the matter, we will refund the fee.</p><p>* Priority handling is available for an additional fee from JPY 10,000, where possible.</p></div>`,
        },
        {
          title: "Formal engagement",
          final: true,
          body: `<p class="flow-text">If you would like us to prepare applications or handle other work, we will set out the scope, timeline and fees before formally accepting the engagement.</p>
          <p class="flow-text" style="color:var(--text-mid);font-size:14px;margin-top:8px;">If you formally engage us for the same matter within three months of receiving our research results, JPY 5,000 of the Research and Advice Plan fee will be credited against our fees.</p>
          <div class="flow-infobox"><div class="flow-infobox-label">Please note</div><ul class="flow-list"><li>To ensure accuracy, our answers may take some time</li><li>We may ask for additional documents depending on the matter</li><li>We do not offer ongoing free consultations</li></ul></div>`,
        },
      ],
      ctaMain: { label: "Message us on WhatsApp", href: site.whatsappUrl, ext: true },
      ctaSub: "Use the contact form",
    },
    fees: {
      title: "Fees",
      desc: "We provide a quote before accepting any engagement, based on your business and the scope of work.",
      head: ["Service", "Fee"],
      groups: [
        { title: "Consultation and research", rows: [["Initial consultation (we listen to your plans and outline the likely procedures and costs)", "Free"], ["Research and Advice Plan (we review your documents and set out the required procedures and timeline)", "From JPY 10,000"]] },
        { title: "Licensing and visa procedures", rows: [["Space Activities Act permissions and certifications", "Quote"], ["Remote Sensing Act licenses and certification", "Quote"], ["Radio station license applications", "Quote"], ["Export and technology transfer license applications", "Quote"], ["Visas for foreign engineers, researchers and executives", `<a href="${site.visaUrl}#fees" style="color:var(--blue);text-decoration:underline">Visa fee table</a>`]] },
      ],
      note: `<strong>General terms</strong><br>
      ・Fees: The amounts shown are the total professional fees payable. No consumption tax is added.<br>
      ・Payment: Fees are payable in Japanese yen by bank transfer before work begins. Bank details are provided with our quote or invoice.<br>
      ・Expenses: Government fees, certificate costs, postage and outside translation costs are charged separately at cost (quoted in advance).<br>
      ・Payments from abroad: International transfer fees are borne by the client.<br>
      ・Visits: No travel charge for online meetings or meetings at our room near Nagatacho Station. For visits we charge actual travel costs within Tokyo; outside Tokyo, travel costs plus a daily allowance; and accommodation where a same-day return is not possible, including overseas (quoted in advance).`,
    },
    articles: {
      title: "Insights",
      desc: "Our articles on Japanese space law and procedures are currently available in Japanese only.",
      more: "View all articles (Japanese)",
      empty: "Articles are in preparation.",
    },
    profile: {
      title: "A Message from Our Representative",
      name: "Haruka Kishi",
      role: "Representative Gyoseishoshi Lawyer, HARUKA Gyoseishoshi Office",
      reg: `Member of the Tokyo Gyoseishoshi Lawyers Association, Registration No. ${site.representative.registrationNumber}`,
      photoAlt: "Haruka Kishi, Representative Gyoseishoshi Lawyer, HARUKA Gyoseishoshi Office",
      body: `Space businesses are not built on rocket and satellite technology alone. Launch and spacecraft operation licenses, radio licenses, export control and visas for engineers coming from abroad: many government procedures support that work.<br><br>
          Japan’s space development has a history of more than 70 years, dating back to the Pencil Rocket launch experiments of 1955. For most of that time it was led by the government and a small number of large companies. Only in recent years have private companies entered in large numbers and space come to be seen as a place for business. The Space Activities Act was amended in 2026, and the review standards are still being updated. Many procedures have few precedents, and there are still few Gyoseishoshi Lawyers who focus on this field.<br><br>
          That is why we do not start by drawing lines around what can and cannot be done. We listen to your plans, check the laws and official information one step at a time and work out with you which procedures are needed and how to proceed. Even where no ready-made answer exists, we will find a way forward together.<br><br>
          Our practice centers on international matters, particularly visas and residence status. We aim to support both Japanese companies and overseas companies entering Japan on the procedural side of their business.<br><br>
          We will help you sincerely so that you can stay focused on your technical challenges.`,
      quoteLabel: "About the name “Haruka”",
      quote: `Haruka is also my own name. <em>My parents chose it with the wish that I would grow up with an open heart.</em> In Japanese, haruka (遥か) evokes a vast distance: the sea and land stretching far away, and space itself. I have always loved the word.<br><br>
          Valuing what we inherit while connecting people with people and the past with the future: carrying it forward into the distant future. That is the philosophy of HARUKA Gyoseishoshi Office.`,
    },
    access: {
      title: "Office Information",
      rows: [
        ["Office", `HARUKA Gyoseishoshi Office<br><span style="font-size:14px;color:var(--text-light)" lang="ja">遥か行政書士事務所</span>`],
        ["Representative", `Haruka Kishi, Gyoseishoshi Lawyer<br><span style="font-size:14px;color:var(--text-light)">Member of the Tokyo Gyoseishoshi Lawyers Association, Registration No. ${site.representative.registrationNumber}</span>`],
        ["Address", "3-6-4 Kanda Nishikicho, Chiyoda-ku, Tokyo 101-0054, Japan"],
        ["Service area", `Based in the Jimbocho and Ochanomizu area of Tokyo, we serve clients throughout Japan and overseas.<br><br>You can consult us in three ways:<br>
        ・Online, from anywhere in Japan or abroad (in English, by written communication only)<br>
        ・In person at a meeting room near Nagatacho Station (a room we use in another company’s office; by appointment)<br>
        ・At a location of your choice, such as a launch site or your office (including remote areas and overseas)<br>
        <span style="font-size:14px;color:var(--text-light)">Travel and other expenses for visits are charged separately (see <a href="#fees">Fees</a>).</span>`],
        ["Hours and contact", `WhatsApp, LINE and contact form: open 24 hours, 365 days a year<br>
        <span style="font-size:14px;color:var(--text-light)">(We aim to reply within 24 hours.)</span><br>
        Email: <a href="mailto:info@haruka-legal.com" style="color:inherit;text-decoration:underline;text-underline-offset:3px">info@haruka-legal.com</a>`],
        ["Website", `<a href="${site.visaUrl}" style="color:inherit;text-decoration:underline;text-underline-offset:3px">${site.visaUrl}</a><br>
        <span style="font-size:14px;color:var(--text-light)">(Visa and immigration support in English, Spanish and Japanese)</span>`],
      ],
      cta: { label: "Contact us on WhatsApp", href: site.whatsappUrl },
    },
    faqTitle: "Frequently Asked Questions",
    faqDesc: "Please take a look before contacting us.",
    faq: [
      { q: "Can we consult you before our company is set up, or while our plans are still at the concept stage?", a: "Yes. We regularly advise on which licenses and notifications are likely to be needed and when to start preparing, before a business is launched." },
      { q: "Can you prepare the technical documents for our rocket or satellite?", a: "Technical judgments such as design and safety assessment are based on materials and evaluations prepared by your engineering team. We organize those materials into the form required for the government procedures, prepare the applications and handle communication with the authorities." },
      { q: "Do you work with companies based outside Japan?", a: "Yes. We work with overseas companies in English by email, WhatsApp and other written channels. Video consultations are available in Japanese only." },
      { q: "Is the consultation free?", a: "The initial consultation is free. We listen to your plans and outline the likely procedures and costs. Individual research and written advice based on your documents is provided under our Research and Advice Plan (from JPY 10,000)." },
      { q: "Can companies outside Tokyo work with you?", a: "Yes. We work with clients throughout Japan and overseas online and by post. We can also visit launch sites, offices and other locations (travel and other expenses are charged separately)." },
      { q: "Can you also handle contracts, company registration or tax?", a: "Disputes and contract negotiations are handled by attorneys, company registration by judicial scriveners and tax by certified tax accountants, so these are outside our practice. When they are needed we will let you know and refer you to the appropriate professional." },
    ],
    contact: {
      title: "Contact Us",
      desc: `<strong>Reach us via WhatsApp or the form below.</strong><br>Inquiries and the initial consultation are free. Open 24 hours.<br><span style="font-size:14px">We reply in English by email or chat. Video calls are available in Japanese only.</span>`,
      showLine: false,
      formLang: "en",
      formMode: "space",
      noscript: 'The form cannot be displayed. Please email us at <a href="mailto:info@haruka-legal.com">info@haruka-legal.com</a>.',
      footer: "We generally reply by email within 24 hours.",
    },
  },
};
