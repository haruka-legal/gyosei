// 外国人向けサイトのトップに出す短いお知らせ（3言語）。
// from〜until（日本時間の日付）のあいだにビルドされたときだけ表示する。
// 毎日0:05に自動ビルドされるので、期間が来れば自動で出て、過ぎれば自動で消える。
// draft: true のものは表示しない（文面を直している途中など）。
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const items = [
  {
    draft: true, // 本人が文面を直してから公開
    from: "2027-01-01",
    until: "2027-01-31",
    en: {
      title: "Happy New Year from Tokyo",
      body: "Thank you to everyone who has contacted us since we opened our office last year. Whether you are planning your move to Japan or already building your life here, we want to keep being an office that supports your new challenge, so you can live in Japan safely and with peace of mind. We wish you a wonderful 2027.",
    },
    es: {
      title: "Feliz Año Nuevo desde Tokio",
      body: "Gracias a todas las personas que se han comunicado con nosotros desde que abrimos la oficina el año pasado. Si está preparando su mudanza a Japón o ya está construyendo su vida aquí, queremos seguir siendo una oficina que apoye su nuevo desafío, para que pueda vivir en Japón con tranquilidad y seguridad. Le deseamos un excelente 2027.",
    },
    ja: {
      title: "あけましておめでとうございます",
      body: "昨年の開業以来、ご連絡をくださった皆さま、ありがとうございました。これから日本へ来る方も、すでに日本で暮らしている方も、新しい挑戦を安心して進められるよう、しっかり支える事務所であり続けたいと思っています。2027年が皆さまにとって良い一年になりますように。",
    },
  },
];
module.exports = items.filter((n) => !n.draft && n.from <= today && today <= n.until);
