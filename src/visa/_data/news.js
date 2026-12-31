// 外国人向けサイトのトップに出す短いお知らせ（3言語）。
// from〜until（日本時間の日付）のあいだにビルドされたときだけ表示する。
// 毎日0:05に自動ビルドされるので、期間が来れば自動で出て、過ぎれば自動で消える。
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const items = [
  {
    from: "2027-01-01",
    until: "2027-01-31",
    en: {
      title: "Happy New Year from Tokyo",
      body: "Thank you to everyone who has contacted us since we opened our office last year. Whether you are planning your move to Japan or already building your life here, we are here to help with your visa, by email or chat. We wish you a wonderful 2027.",
    },
    es: {
      title: "Feliz Año Nuevo desde Tokio",
      body: "Gracias a todas las personas que se han comunicado con nosotros desde que abrimos la oficina el año pasado. Si está preparando su mudanza a Japón o ya está construyendo su vida aquí, con gusto le ayudamos con su visa por correo o chat. Le deseamos un excelente 2027.",
    },
    ja: {
      title: "あけましておめでとうございます",
      body: "昨年の開業以来、ご連絡をくださった皆さま、ありがとうございました。これから日本へ来る方も、すでに日本で暮らしている方も、ビザのことはメールやチャットで気軽にご相談ください。2027年が皆さまにとって良い一年になりますように。",
    },
  },
];
module.exports = items.filter((n) => n.from <= today && today <= n.until);
