// 外国人向けサイト（/visa/ EN・ES・JA）の料金表。
// 日本語版（/gyosei/ src/index.njk の料金表）と同じ金額にそろえること。
// 金額は円（免税事業者のため消費税の上乗せなし）。from: true で「〜」、plus: true で「＋」を付けます。

module.exports = {
  labels: {
    service: { en: "Service", es: "Servicio", ja: "業務" },
    fee: { en: "Fee", es: "Honorario", ja: "料金" },
    condition: { en: "Condition", es: "Condición", ja: "条件" },
    extra: { en: "Additional fee", es: "Cargo adicional", ja: "追加料金" },
    size: { en: "Number of foreign employees", es: "Número de empleados extranjeros", ja: "規模" },
    monthly: { en: "Monthly", es: "Mensual", ja: "月額" },
  },

  // 事前調査のプラン（料金表のいちばん上にカードで表示）
  assessment: {
    title: { en: "Before You Apply — Preliminary Assessment", es: "Antes de solicitar — Evaluación previa", ja: "申請の前に｜在留資格の事前調査" },
    lead: {
      en: "Before you apply, check whether you can apply in your current situation. We answer each topic you choose in a written report (PDF). After the assessment, you are free to decide whether to apply.",
      es: "Antes de solicitar, compruebe si puede presentar la solicitud en su situación actual. Respondemos cada tema que elija en un informe escrito (PDF). Después de la evaluación, usted decide libremente si presenta la solicitud.",
      ja: "申請の前に、今の状況で申請できそうかを確かめてみませんか。選んだ項目ごとに、行政書士が書面（PDF）でお答えします。申請するかどうかは、結果を見てから決められます。",
    },
    plans: [
      { name: { en: "Basic", es: "Básico", ja: "ライト" }, jpy: 30000, credit: 10000,
        items: { en: "Up to 3 topics", es: "Hasta 3 temas", ja: "3項目まで" },
        who: { en: "When you have a clear question in mind", es: "Si tiene clara su consulta", ja: "確認したいことがはっきりしている方に" } },
      { name: { en: "Standard", es: "Estándar", ja: "スタンダード" }, jpy: 45000, credit: 20000, rec: true,
        badge: { en: "Recommended", es: "Recomendado", ja: "おすすめ" },
        items: { en: "Up to 5 topics", es: "Hasta 5 temas", ja: "5項目まで" },
        who: { en: "When you want to check several questions or concerns before applying", es: "Si quiere aclarar varias dudas antes de solicitar", ja: "申請前の疑問や不安を、まとめて確かめたい方に" },
        hint: { en: "Not sure which to choose? Start here.", es: "¿No sabe cuál elegir? Empiece por aquí.", ja: "迷ったら、まずはこちら" } },
      { name: { en: "Comprehensive", es: "Integral", ja: "総合調査" }, jpy: 65000, credit: 30000,
        items: { en: "Up to 8 topics, plus an overall plan", es: "Hasta 8 temas, más un plan general", ja: "8項目まで＋全体の方針" },
        who: { en: "When you want a plan for the next steps", es: "Si quiere ordenar también los próximos pasos", ja: "今後の手続きの進め方まで整理したい方に" } },
    ],
    includes: {
      en: "In every plan, we answer each topic with our findings, the reasons and grounds, and the next steps and points to note.",
      es: "En todos los planes, respondemos cada tema con los resultados, los motivos y fundamentos, y los próximos pasos y puntos a tener en cuenta.",
      ja: "どのプランも、項目ごとに「調査結果」「判断の理由と根拠」「今後の対応と注意点」をお答えします。",
    },
    chooser: {
      title: { en: "Which describes you?", es: "¿Cuál es su caso?", ja: "あなたはどちらですか？" },
      a: { title: { en: "You already know which status of residence you need", es: "Ya sabe qué estatus de residencia necesita", ja: "取りたい在留資格・今の在留資格が決まっている" },
           desc: { en: "You want to check whether your application will work, or whether your current job fits your status", es: "Quiere comprobar si su solicitud saldrá adelante o si su trabajo actual encaja con su estatus", ja: "「この申請、通りそう？」「今の働き方で大丈夫？」を確かめたい方" },
           go: { en: "See the 3 plans", es: "Ver los 3 planes", ja: "3つのプランを見る" } },
      b: { title: { en: "You do not know which status of residence suits you", es: "No sabe qué estatus de residencia le conviene", ja: "どの在留資格が合うか分からない" },
           desc: { en: "You want to come to Japan or change your work or family situation, but do not know what to apply for", es: "Quiere venir a Japón o cambiar su situación laboral o familiar, pero no sabe qué solicitar", ja: "日本に来たい・働き方や家族の状況を変えたい、でも何を申請すればいいか分からない方" },
           go: { en: "See the Visa Pathway Assessment", es: "Ver la Evaluación de opciones", ja: "在留資格選定・比較調査を見る" } },
    },
    pathway: {
      lead: { en: "Not sure which status of residence suits you?", es: "¿No sabe qué estatus de residencia le conviene?", ja: "どの在留資格が合うか分からない方へ" },
      name: { en: "Visa Pathway Assessment", es: "Evaluación de opciones de residencia", ja: "在留資格選定・比較調査" }, jpy: 80000, credit: 40000,
      per: { en: "(1 person)", es: "(1 persona)", ja: "（1名分）" },
      whoTitle: { en: "For you if", es: "Para usted si", ja: "こんな方に" },
      who: {
        en: ["You want to come to Japan but do not know which visa to apply for", "You want to change your current status because of a new job, a business or marriage", "You have several options and want to know which works best"],
        es: ["Quiere venir a Japón pero no sabe qué visa solicitar", "Quiere cambiar su estatus actual por un nuevo empleo, un negocio o un matrimonio", "Tiene varias opciones y quiere saber cuál le conviene más"],
        ja: ["日本に来たいが、どのビザを申請すればいいか分からない", "転職・起業・結婚などで、今の在留資格から変えたい", "候補がいくつかあり、どれが有利か比べたい"],
      },
      getTitle: { en: "What you will find out", es: "Qué sabrá", ja: "調査でわかること" },
      get: {
        en: ["A comparison of the statuses of residence you may be able to obtain, based on your background and goals", "The requirements for each, and whether you meet them", "Our recommended option and the reasons"],
        es: ["Una comparación de los estatus de residencia que podría obtener, según su perfil y sus objetivos", "Los requisitos de cada uno y si los cumple", "La opción que le recomendamos y los motivos"],
        ja: ["ご経歴やご希望をもとに、取得の可能性がある在留資格を抽出して比較", "それぞれの要件と、満たしているかどうか", "いちばんおすすめの在留資格と、その理由"],
      },
      cta: { en: "Request the Visa Pathway Assessment", es: "Solicitar la Evaluación de opciones de residencia", ja: "在留資格選定・比較調査を申し込む" },
    },
    selectLabel: { en: "Choose this plan →", es: "Elegir este plan →", ja: "このプランで申し込む →" },
    creditLabel: { en: "¥{n} off if you apply with us", es: "¥{n} de descuento si solicita con nosotros", ja: "申請に進むと{n}円差し引き" },
    notes: {
      en: ["Time to answer: usually within 7 business days after we have all the necessary documents", "If you ask us to file a Certificate of Eligibility, change of status, permanent residency or naturalization application within 3 months after the assessment, we deduct the amount shown above from the application fee (one application per assessment; the deduction cannot exceed the application fee)", "Priority service (within 3 business days): +¥15,000 (eligible cases only)", "Cases involving two or more people, and complex cases, are quoted individually"],
      es: ["Plazo de respuesta: normalmente 7 días hábiles desde que tengamos todos los documentos necesarios", "Si nos encarga una solicitud de Certificado de Elegibilidad, cambio de estatus, residencia permanente o naturalización dentro de los 3 meses siguientes a la evaluación, descontamos el importe indicado de la tarifa de la solicitud (una solicitud por evaluación; el descuento no puede superar la tarifa de la solicitud)", "Atención prioritaria (en 3 días hábiles): +¥15,000 (solo casos que lo permitan)", "Los casos de dos o más personas y los casos complejos se presupuestan de forma individual"],
      ja: ["回答までの期間：必要な資料がすべてそろってから、通常7営業日以内", "事前調査のあと3か月以内に、在留資格認定証明書・在留資格変更・永住許可・帰化の申請をご依頼いただいた場合、上記の金額を申請の報酬から差し引きます（1回の調査につき申請1件まで。差し引く額は申請の報酬が上限です）", "優先対応（3営業日以内）：+15,000円（対応できる案件のみ）", "2人以上の調査や複雑な案件は、個別にお見積もりします"],
    },
    cta: { en: "Select your topics and view your fee", es: "Elija los temas y vea la tarifa", ja: "調べてほしい項目を選んで料金を見る" },
    ctaUrl: { en: "https://plan.haruka-legal.com/plan/?lang=en&src=visa-en-fees", es: "https://plan.haruka-legal.com/plan/?lang=es&src=visa-es-fees", ja: "https://plan.haruka-legal.com/plan/?lang=ja&src=visa-ja-fees" },
    more: { en: "See what the assessment covers", es: "Ver en qué consiste la evaluación", ja: "事前調査の内容を詳しく見る" },
    moreUrl: { en: "/visa/assessment/", es: "/visa/es/assessment/", ja: "/visa/ja/assessment/" },
  },

  // トップページに出す代表的な料金（日本人向けの総合トップと同じ金額）
  summary: [
    { jpy: 130000, from: true, label: { en: "Work visa — hiring from abroad (Certificate of Eligibility)", es: "Visa de trabajo — contratación desde el extranjero (Certificado de Elegibilidad)", ja: "就労ビザ（海外からの呼び寄せ）" } },
    { jpy: 120000, label: { en: "Spouse visa (Certificate of Eligibility / change of status)", es: "Visa de cónyuge (Certificado de Elegibilidad / cambio de estatus)", ja: "配偶者ビザ（認定・変更）" } },
    { jpy: 110000, label: { en: "Dependent (Family Stay) visa (Certificate of Eligibility / change of status)", es: "Visa de Dependiente (Certificado de Elegibilidad / cambio de estatus)", ja: "家族滞在（認定・変更）" } },
    { jpy: 45000, from: true, label: { en: "Extension of period of stay", es: "Renovación del período de estancia", ja: "在留期間の更新" } },
    { jpy: 330000, from: true, label: { en: "Business Manager visa (Certificate of Eligibility / change of status)", es: "Visa de Gestión Empresarial (Certificado de Elegibilidad / cambio de estatus)", ja: "経営管理ビザ（認定・変更）" } },
    { jpy: 145000, from: true, label: { en: "Permanent residency", es: "Residencia permanente", ja: "永住許可申請" } },
    { jpy: 185000, from: true, label: { en: "Naturalization", es: "Naturalización", ja: "帰化申請" } },
  ],
  groups: [
    {
      title: { en: "For Companies — Hiring Foreign Employees", es: "Para Empresas — Contratación de Extranjeros", ja: "企業向け｜外国人雇用サポート" },
      tables: [
        {
          caption: { en: "Engineer / Specialist in Humanities / International Services", es: "Ingeniero / Especialista en Humanidades / Servicios Internacionales", ja: "技術・人文知識・国際業務（技人国）" },
          rows: [
            { label: { en: "Certificate of Eligibility (hiring from abroad)", es: "Certificado de Elegibilidad (contratación desde el extranjero)", ja: "在留資格認定証明書（海外からの呼び寄せ）" }, jpy: 130000 },
            { label: { en: "Change of status of residence", es: "Cambio de estatus de residencia", ja: "在留資格変更" }, jpy: 120000 },
            { label: { en: "Extension of period of stay (same employer)", es: "Renovación del período de estancia (mismo empleador)", ja: "在留期間更新（転職なし）" }, jpy: 55000 },
            { label: { en: "Extension of period of stay (after changing jobs)", es: "Renovación del período de estancia (tras cambiar de empleo)", ja: "在留期間更新（転職あり）" }, jpy: 110000 },
          ],
          note: { en: "The same fees apply to Intra-company Transferee and Highly Skilled Professional (i)(a)/(i)(b).", es: "Los mismos honorarios se aplican a Traslado Intraempresarial y Profesional Altamente Calificado (i)(a)/(i)(b).", ja: "企業内転勤・高度専門職1号イ・ロも同じ料金です。" },
        },
        {
          caption: { en: "Specified Skilled Worker (SSW)", es: "Trabajador con Habilidades Específicas (SSW)", ja: "特定技能" },
          rows: [
            { label: { en: "Certificate of Eligibility", es: "Certificado de Elegibilidad", ja: "在留資格認定証明書" }, jpy: 165000 },
            { label: { en: "Change of status of residence", es: "Cambio de estatus de residencia", ja: "在留資格変更" }, jpy: 155000 },
            { label: { en: "Extension of period of stay", es: "Renovación del período de estancia", ja: "在留期間更新" }, jpy: 90000 },
            { label: { en: "Annual regular notification (up to 3 workers)", es: "Notificación periódica anual (hasta 3 trabajadores)", ja: "定期届出（年1回・3名まで）" }, jpy: 35000, from: true },
            { label: { en: "Ad-hoc notification (per notification)", es: "Notificación ocasional (por notificación)", ja: "随時届出（1件）" }, jpy: 20000, from: true },
          ],
          note: { en: "Annual regular notification: ¥5,000 is added per worker from the 4th. Employment for Skill Development (starting April 2027) is quoted individually.", es: "Notificación periódica anual: se añaden ¥5,000 por cada trabajador a partir del cuarto. El Empleo para el Desarrollo de Habilidades (a partir de abril de 2027) se presupuesta de forma individual.", ja: "定期届出は、4名以降1名につき5,000円を加算します。育成就労（2027年4月開始）は、個別にお見積りします。" },
        },
        {
          kind: "extra",
          caption: { en: "Additional fees that may apply", es: "Cargos adicionales que pueden aplicarse", ja: "状況によって追加となる料金" },
          rows: [
            { label: { en: "Company less than 3 years old", es: "Empresa con menos de 3 años", ja: "設立3年未満の新設会社" }, jpy: 35000, plus: true },
            { label: { en: "Loss in the most recent fiscal year", es: "Pérdidas en el último ejercicio fiscal", ja: "直近決算が赤字" }, jpy: 35000, plus: true },
            { label: { en: "14 days or less until the current visa expires", es: "14 días o menos hasta el vencimiento del visado actual", ja: "在留期限まで14日以内" }, jpy: 35000, plus: true },
            { label: { en: "Reapplication after a denial (filed by another office or by yourself)", es: "Nueva solicitud tras una denegación (presentada por otra oficina o por usted)", ja: "他事務所・自己申請からの再申請" }, jpy: 35000, plus: true },
            { label: { en: "We obtain Japanese certificates on your behalf", es: "Obtenemos por usted los certificados japoneses", ja: "国内書類取得代行" }, jpy: 45000, plus: true },
          ],
          note: { en: "If more than one condition applies, we will give you an individual quote after reviewing your case.", es: "Si se aplica más de una condición, le daremos un presupuesto individual tras revisar su caso.", ja: "複数の条件に該当する場合は、内容確認後に個別でお見積りします。" },
        },
        {
          kind: "monthly",
          caption: { en: "Ongoing support (monthly retainer plan)", es: "Soporte continuo (plan mensual)", ja: "継続サポート（顧問プラン）" },
          rows: [
            { label: { en: "1–2 foreign employees", es: "1–2 empleados extranjeros", ja: "外国人1〜2名在籍" }, jpy: 20000, from: true },
            { label: { en: "3–5 foreign employees", es: "3–5 empleados extranjeros", ja: "外国人3〜5名在籍" }, jpy: 55000, from: true },
            { label: { en: "6–10 foreign employees", es: "6–10 empleados extranjeros", ja: "外国人6〜10名在籍" }, jpy: 90000, from: true },
            { label: { en: "11 or more", es: "11 o más", ja: "外国人11名以上" }, text: { en: "Quote on request", es: "Presupuesto a medida", ja: "別途お見積り" } },
          ],
          note: { en: "Includes: questions about visas and employing foreign staff by chat; tracking of visa expiry dates with advance reminders; tracking of notification deadlines with document lists; updates on relevant law changes; and preparing the annual regular notification for Specified Skilled Workers. Ad-hoc notifications, visa applications (Certificate of Eligibility, change, extension) and complex individual research are charged separately (retainer clients get 10% off application fees). The scope, number of employees and contract period are set in each individual contract. We are not a Registered Support Organization, so the support services required of one are not included.", es: "Incluye: consultas por chat sobre el estatus de residencia y la contratación de personal extranjero; control de fechas de vencimiento con avisos previos; control de los plazos de notificación con lista de documentos; información sobre cambios legales relevantes; y preparación de la notificación periódica anual del Trabajador con Habilidades Específicas. Las notificaciones ocasionales, las solicitudes de visa (Certificado de Elegibilidad, cambio, renovación) y las investigaciones individuales complejas se cobran aparte (10% de descuento en los honorarios de solicitud para clientes del plan mensual). El alcance, el número de empleados y la duración se fijan en cada contrato. No somos una Organización de Apoyo Registrada, por lo que no se incluyen los servicios de apoyo que corresponden a esas organizaciones.", ja: "含まれるもの：在留資格・外国人雇用に関するご相談（LINE）・在留期限の管理と事前通知・届出期限の管理と必要書類のご案内・関連する法改正の情報提供・特定技能の定期届出（年1回）の書類作成。随時届出の書類作成、在留資格の申請（認定・変更・更新）、複雑な個別調査は別料金です（顧問先は申請の報酬から10%お引きします）。業務の範囲・対象人数・契約期間は個別の契約で定めます。当事務所は登録支援機関ではないため、登録支援機関が行う支援業務は含みません。" },
        },
      ],
    },
    {
      title: { en: "Spouse Visa & International Marriage", es: "Visa de Cónyuge y Matrimonio Internacional", ja: "個人向け｜配偶者ビザ・国際結婚" },
      tables: [
        {
          rows: [
            { label: { en: "Certificate of Eligibility (bringing your spouse from abroad)", es: "Certificado de Elegibilidad (traer a su cónyuge desde el extranjero)", ja: "在留資格認定証明書（海外からの呼び寄せ）" }, jpy: 120000 },
            { label: { en: "Change of status of residence", es: "Cambio de estatus de residencia", ja: "在留資格変更" }, jpy: 120000 },
            { label: { en: "Extension of period of stay (standard)", es: "Renovación del período de estancia (estándar)", ja: "在留期間更新（通常）" }, jpy: 55000 },
            { label: { en: "Extension of period of stay (remarriage after divorce / complex cases)", es: "Renovación del período de estancia (nuevo matrimonio tras divorcio / casos complejos)", ja: "在留期間更新（離婚後再婚・複雑案件）" }, jpy: 110000 },
            { label: { en: "International marriage procedure support", es: "Apoyo con los trámites de matrimonio internacional", ja: "国際結婚手続きサポート" }, jpy: 55000, from: true },
          ],
        },
        {
          kind: "extra",
          caption: { en: "Additional fees that may apply", es: "Cargos adicionales que pueden aplicarse", ja: "状況によって追加となる料金" },
          rows: [
            { label: { en: "Overstay, or during a period of denied landing", es: "Exceso de estancia o período de prohibición de entrada", ja: "オーバーステイ・上陸拒否期間中" }, jpy: 55000, plus: true },
            { label: { en: "Divorced two or more times", es: "Dos o más divorcios", ja: "離婚歴が2回以上ある" }, jpy: 35000, plus: true },
            { label: { en: "Age difference of 15 years or more", es: "Diferencia de edad de 15 años o más", ja: "年齢差が15歳以上" }, jpy: 35000, plus: true },
            { label: { en: "Japanese spouse's annual income ¥2 million or less", es: "Ingreso anual del cónyuge japonés de ¥2 millones o menos", ja: "日本人側の年収200万円以下" }, jpy: 35000, plus: true },
            { label: { en: "Reapplication after a denial (filed by another office or by yourself)", es: "Nueva solicitud tras una denegación (presentada por otra oficina o por usted)", ja: "他事務所・自己申請からの再申請" }, jpy: 35000, plus: true },
          ],
          note: { en: "If more than one condition applies, we will give you an individual quote after reviewing your case.", es: "Si se aplica más de una condición, le daremos un presupuesto individual tras revisar su caso.", ja: "複数の条件に該当する場合は、内容確認後に個別でお見積りします。" },
        },
      ],
    },
    {
      title: { en: "Business Manager Visa (Starting a Business in Japan)", es: "Visa de Gestión Empresarial (Iniciar un Negocio en Japón)", ja: "経営管理ビザ（日本での起業・会社経営）" },
      tables: [
        {
          rows: [
            { label: { en: "Certificate of Eligibility (from abroad)", es: "Certificado de Elegibilidad (desde el extranjero)", ja: "在留資格認定証明書（海外からの呼び寄せ）" }, jpy: 330000, from: true },
            { label: { en: "Change of status of residence", es: "Cambio de estatus de residencia", ja: "在留資格変更" }, jpy: 330000, from: true },
            { label: { en: "Extension of period of stay", es: "Renovación del período de estancia", ja: "在留期間更新" }, jpy: 130000, from: true },
          ],
          note: { en: "The same fees apply to Highly Skilled Professional (i)(c) (business management). Company setup costs are separate. We start by checking whether your plan meets the permit criteria revised in October 2025 (including capital of ¥30 million or more).", es: "Los mismos honorarios se aplican a Profesional Altamente Calificado (i)(c) (gestión empresarial). Los costos de constitución de la empresa son aparte. Empezamos verificando si su plan cumple los criterios revisados en octubre de 2025 (incluido un capital de ¥30 millones o más).", ja: "高度専門職1号ハ（経営・管理の活動）も同じ料金です。会社設立にかかる費用は別途です。2025年10月の許可基準改正（資本金3,000万円以上など）を満たしているかの確認から承ります。" },
        },
      ],
    },
    {
      title: { en: "Permanent Residency & Naturalization", es: "Residencia Permanente y Naturalización", ja: "個人向け｜永住・帰化" },
      tables: [
        {
          rows: [
            { label: { en: "Permanent residency (employees)", es: "Residencia permanente (empleados)", ja: "永住許可申請（会社員）" }, jpy: 145000 },
            { label: { en: "Permanent residency (business owners / self-employed)", es: "Residencia permanente (empresarios / autónomos)", ja: "永住許可申請（経営者・個人事業主）" }, jpy: 175000 },
            { label: { en: "Naturalization (employees)", es: "Naturalización (empleados)", ja: "帰化申請（会社員・被雇用者）" }, jpy: 185000 },
            { label: { en: "Naturalization (business owners / self-employed)", es: "Naturalización (empresarios / autónomos)", ja: "帰化申請（経営者・個人事業主）" }, jpy: 265000 },
            { label: { en: "Permanent residency — each family member applying at the same time", es: "Residencia permanente — por cada familiar que solicita al mismo tiempo", ja: "永住許可申請：同時に申請するご家族（1名につき）" }, jpy: 45000, plus: true },
            { label: { en: "Naturalization — each family member applying at the same time", es: "Naturalización — por cada familiar que solicita al mismo tiempo", ja: "帰化申請：同時に申請するご家族（1名につき）" }, jpy: 55000, plus: true },
          ],
          note: { en: "For permanent residency, the government fee paid to Immigration (¥200,000 per person) is separate.", es: "Para la residencia permanente, la tasa oficial que se paga a Inmigración (¥200,000 por persona) es aparte.", ja: "永住許可申請では、入管に納める手数料（1名につき200,000円）が別途かかります。" },
        },
      ],
    },
    {
      title: { en: "Other Statuses of Residence & Procedures", es: "Otros Estatus de Residencia y Trámites", ja: "その他の在留資格・手続き" },
      tables: [
        {
          rows: [
            { label: { en: "Dependent (Family Stay) — Certificate of Eligibility / change of status", es: "Dependiente (Estancia Familiar) — Certificado de Elegibilidad / cambio de estatus", ja: "家族滞在（認定・変更）" }, jpy: 110000 },
            { label: { en: "Dependent — applied for together with the work visa (per person)", es: "Dependiente — solicitado junto con la visa de trabajo (por persona)", ja: "家族滞在（就労ビザと同時申請・1名につき）" }, jpy: 55000 },
            { label: { en: "Dependent — extension", es: "Dependiente — renovación", ja: "家族滞在（更新）" }, jpy: 45000 },
            { label: { en: "Long-Term Resident — Certificate of Eligibility / change of status", es: "Residente de Largo Plazo — Certificado de Elegibilidad / cambio de estatus", ja: "定住者（認定・変更）" }, jpy: 120000, from: true },
            { label: { en: "Long-Term Resident — extension", es: "Residente de Largo Plazo — renovación", ja: "定住者（更新）" }, jpy: 55000 },
            { label: { en: "Designated Activities (e.g. parents of Highly Skilled Professionals) — Certificate of Eligibility / change of status", es: "Actividades Designadas (p. ej., padres de Profesionales Altamente Calificados) — Certificado de Elegibilidad / cambio de estatus", ja: "特定活動（高度人材の親など）（認定・変更）" }, jpy: 120000, from: true },
            { label: { en: "Designated Activities — extension", es: "Actividades Designadas — renovación", ja: "特定活動（更新）" }, jpy: 45000 },
            { label: { en: "Student visa extension", es: "Renovación de visa de estudiante", ja: "留学ビザ更新" }, jpy: 45000 },
            { label: { en: "Temporary Visitor — invitation documents from Japan (family visits, business)", es: "Visitante Temporal — documentos de invitación desde Japón (visitas familiares, negocios)", ja: "短期滞在（親族訪問・商用などの招へい書類の作成）" }, jpy: 55000, from: true },
            { label: { en: "Certificate of Authorized Employment (e.g. after changing jobs)", es: "Certificado de Autorización de Empleo (p. ej., tras cambiar de empleo)", ja: "就労資格証明書（転職したときなど）" }, jpy: 90000 },
            { label: { en: "Permission to engage in activity outside status (comprehensive, up to 28 hours a week)", es: "Permiso para actividades fuera del estatus (general, hasta 28 horas semanales)", ja: "資格外活動許可（包括許可・週28時間以内）" }, jpy: 15000 },
            { label: { en: "Permission to engage in activity outside status (individual permission)", es: "Permiso para actividades fuera del estatus (permiso individual)", ja: "資格外活動許可（個別許可）" }, jpy: 55000 },
            { label: { en: "Re-entry permit", es: "Permiso de reingreso", ja: "再入国許可" }, jpy: 10000 },
            { label: { en: "Acquisition of status of residence (e.g. a child born in Japan)", es: "Obtención de estatus de residencia (p. ej., un hijo nacido en Japón)", ja: "在留資格取得（日本で生まれた子など）" }, jpy: 90000 },
          ],
        },
      ],
    },
  ],

  terms: {
    title: { en: "Common Terms", es: "Condiciones Generales", ja: "共通事項" },
    items: {
      en: [
        "Fees: no additional consumption tax will be charged on the fees shown. Actual costs such as revenue stamps and certificate fees are charged separately.",
        "Payment: the full fee is paid in advance when you engage us. Work begins after payment is confirmed.",
        "Payment methods: bank transfer in Japanese yen. If you are paying from outside Japan, you can also pay in US dollars or euros via Wise. We will send the payment details with your invoice. Transfer fees are paid by the sender.",
        "Preliminary Assessment: from ¥30,000, depending on how many topics you choose. If, within 3 months from the date we send our report, we formally accept your Certificate of Eligibility, change of status, permanent residency or naturalization application for the same case, we deduct ¥10,000–¥40,000 from our application service fee, depending on your assessment plan (one application per assessment; the deduction cannot exceed the application fee). This cannot be combined with the retainer-plan discount; we apply whichever saves you more.",
        "Obtaining official certificates in Japan for individuals: from ¥20,000 (for 1 person, up to 3 issuing offices; ¥5,000 for each additional office). Certificate fees and postage are charged separately.",
        "Out-of-pocket costs are separate: translation, certificates, postage, etc. We quote these in advance.",
        "Government fees paid to Immigration are separate (from October 2026: ¥10,000–¥75,000 depending on the period of stay granted; ¥200,000 for permanent residency).",
        "If you would like us to travel to meet you: travel, accommodation and other related expenses are charged separately (quoted in advance).",
      ],
      es: [
        "Honorarios: no se añadirá ningún importe adicional en concepto de impuesto al consumo a los honorarios indicados. Los gastos reales, como timbres fiscales y certificados, se cobran aparte.",
        "Pago: el honorario completo se paga por adelantado al contratar. El trabajo comienza tras confirmar el pago.",
        "Métodos de pago: transferencia bancaria en yenes. Si paga desde el extranjero, también puede pagar en dólares estadounidenses o euros a través de Wise. Le enviaremos los datos de pago junto con la factura. Las comisiones de envío corren a cargo del remitente.",
        "Evaluación previa: desde ¥30,000, según el número de temas que elija. Si, dentro de los 3 meses siguientes al envío del informe, aceptamos formalmente el encargo de su solicitud de Certificado de Elegibilidad, cambio de estatus, residencia permanente o naturalización del mismo caso, descontamos de nuestros honorarios de tramitación entre ¥10,000 y ¥40,000 según el plan de evaluación (una solicitud por evaluación; el descuento no puede superar los honorarios de tramitación). No se combina con el descuento del plan mensual; aplicamos el que le resulte más favorable.",
        "Obtención de certificados oficiales en Japón para particulares: desde ¥20,000 (para 1 persona, hasta 3 oficinas emisoras; ¥5,000 por cada oficina adicional). Las tasas de los certificados y el envío se cobran aparte.",
        "Gastos aparte: traducciones, certificados, envíos, etc. Se los presupuestamos por adelantado.",
        "Las tasas oficiales que se pagan a Inmigración son aparte (desde octubre de 2026: de ¥10,000 a ¥75,000 según el período de estancia concedido; ¥200,000 para la residencia permanente).",
        "Si desea que viajemos para reunirnos con usted: los gastos de viaje, alojamiento y otros gastos relacionados se cobran aparte (con presupuesto previo).",
      ],
      ja: [
        "料金：表示料金に消費税を別途加算することはありません。収入印紙代・証明書の取得費用などの実費は別途ご負担いただきます",
        "お支払い：ご依頼確定時に報酬の全額をお支払いいただき、ご入金を確認してから業務を始めます",
        "お支払い方法：銀行振込（日本円）。海外からは、Wise（ワイズ）を通じて米ドル・ユーロでお支払いいただくこともできます。振込先は、ご依頼時にお送りする請求書でご案内します。送金・振込の手数料はお客様のご負担となります",
        "在留資格の事前調査：30,000円〜（調べてほしい項目の数で決まります）。調査結果をお送りした日から3か月以内に、同じ案件の在留資格認定証明書・在留資格変更・永住許可・帰化の申請を当事務所が正式にお受けした場合は、調査のプランに応じて10,000〜40,000円を申請報酬から差し引きます（1回の調査につき申請1件まで。差し引く額は申請報酬が上限です）。顧問プランの割引とは併用できず、お得になるほうを1つ適用します",
        "国内の公的証明書の取得代行（個人の方）：20,000円〜（1名分・取得先3か所まで。1か所増えるごとに5,000円を加算）。証明書の発行手数料・郵送料は別途ご負担いただきます",
        "別途実費：翻訳料・証明書取得費用・郵送料など（事前にお見積りします）",
        "入管に納める手数料は別途：2026年10月から、許可される在留期間に応じて10,000〜75,000円、永住許可は200,000円です",
        "出張の費用：対面でのご相談で伺う場合は、交通費・宿泊費などの諸費用を別途いただきます（事前にお見積りします）",
      ],
    },
  },
};
