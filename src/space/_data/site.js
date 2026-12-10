// 宇宙ビジネス支援サイトの基本設定。相続サイト（src/souzoku）と同じ型。
// サイトのURLはここ1か所だけに書きます（canonical・OGP・サイトマップ・llms.txt はすべてここから作られます）。
// テンプレートや記事に https://〜 のサイトURLを直接書かないでください。
module.exports = {
  name: "遥か行政書士事務所",
  nameEn: "HARUKA Gyoseishoshi Office",
  url: "https://haruka-legal.com/space",
  address: "東京都千代田区神田錦町3−6−4",
  postalCode: "101-0054",
  addressStreet: "神田錦町3-6-4",
  representative: {
    name: "岸 はるか",
    jobTitle: "行政書士",
    association: "東京都行政書士会",
    registrationNumber: "26083037",
    sameAs: ["https://www.linkedin.com/in/haruka-kishi"]
  },
  knowsAbout: ["宇宙活動法","人工衛星の管理に係る許可","ロケットの打上げに係る許可","型式認定","打上げ施設の適合認定","衛星リモートセンシング法","衛星リモートセンシング装置使用許可","衛星リモートセンシング記録取扱認定","無線局免許申請","安全保障貿易管理","在留資格","高度専門職","技術・人文知識・国際業務","経営・管理"],
  serviceAreas: ["千代田区","中央区","港区","新宿区","文京区","台東区","墨田区","荒川区"],
  lineUrl: "https://lin.ee/Sgysu6a",
  whatsappUrl: "https://wa.me/message/4LGRAXE7VN4ZB1",
  logo: "/images/logo.jpg",
  internationalUrl: "https://haruka-legal.com/gyosei/",
  visaUrl: "https://haruka-legal.com/visa/",
  navLinks: [
    { href: "", label: "トップ", key: "top" },
    { href: "#services", label: "業務内容", key: "services" },
    { href: "#law", label: "宇宙関連の法律", key: "law" },
    { href: "#flow", label: "ご相談の流れ", key: "flow" },
    { href: "#fees", label: "料金", key: "fees" },
    { href: "articles/", label: "お役立ち記事", key: "articles" },
    { href: "#profile", label: "代表挨拶", key: "profile" },
    { href: "#faq", label: "よくある質問", key: "faq" },
    { href: "#access", label: "事務所案内", key: "access" },
    { href: "#contact", label: "お問い合わせ", key: "contact" }
  ]
};
