// サイト全体で使う文言・データ（ココナラの出品・プロフィールと内容をそろえています）

export const SITE_NAME = "一人情シス";
export const SITE_TAGLINE = "IT担当がいない会社の「外注の情シス」";
export const COCONALA_PROFILE_URL = "https://coconala.com/users/2815123";

export type Service = {
    id: string;
    no: string;
    title: string;
    catch: string;
    price: string;
    priceNote: string;
    period: string;
    points: string[];
    coconalaUrl: string;
};

export const services: Service[] = [
    {
        id: "system",
        no: "01",
        title: "業務システム開発",
        catch: "紙・Excelで回している申請・稟議・契約・案件管理を、Webシステムに。",
        price: "40,000円〜",
        priceNote: "ログイン・一覧・入力フォーム1種類・CSV出力・操作説明書",
        period: "3週間〜",
        points: [
            "今お使いの書類やExcelから、画面と機能の案をご提案",
            "承認フロー・メール通知・集計グラフなど、必要な機能だけ追加",
            "サーバーはお客様名義。設定と公開は代行します",
        ],
        coconalaUrl: "https://coconala.com/services/4582938",
    },
    {
        id: "automation",
        no: "02",
        title: "CSV・Excel集計の自動化",
        catch: "毎月の帳票づくりを、ファイルを入れてボタン一つに。",
        price: "20,000円〜",
        priceNote: "1種類のファイルから、表2種類まで",
        period: "10日〜",
        points: [
            "会計ソフトや基幹システムのCSVから、損益表・推移表などを自動作成",
            "Googleスプレッドシート・Excelマクロ・Pythonから、使いやすい形をご提案",
            "グラフやPDF出力も追加できます",
        ],
        coconalaUrl: "https://coconala.com/services/4583192",
    },
    {
        id: "repair",
        no: "03",
        title: "既存システムの改修",
        catch: "作った業者と連絡が取れなくても大丈夫。1か所から直します。",
        price: "20,000円〜",
        priceNote: "調査と、3か所までの修正",
        period: "5日〜",
        points: [
            "PHP・Laravel・WordPressなどの不具合修正・機能追加",
            "原因と直し方を、専門用語を使わずにご説明",
            "本番サーバーへの反映やバージョンアップの調査も承ります",
        ],
        coconalaUrl: "https://coconala.com/services/4583008",
    },
    {
        id: "website",
        no: "04",
        title: "業種に合わせたホームページ制作",
        catch: "産廃・解体・遺品整理業のホームページを、問い合わせが来る構成で。",
        price: "60,000円〜",
        priceNote: "5ページ程度・スマホ対応・公開作業まで",
        period: "1か月〜",
        points: [
            "同業のサイト制作の経験から、料金・品目・対応エリアが伝わる構成に",
            "施工事例やお知らせを自分で更新できる仕組みも追加できます",
            "公開後の更新・保守（月額5,000円〜）もお任せいただけます",
        ],
        coconalaUrl: "https://coconala.com/services/4583246",
    },
];

export const worries = [
    "社内にIT担当がいなくて、システムのことを相談できる人がいない",
    "申請書や稟議書を紙で回していて、決裁まで時間がかかる",
    "毎月のExcel集計に、何時間もかかっている",
    "システムを作った業者と連絡が取れなくなった",
    "ホームページが古くて、問い合わせにつながっていない",
];

export const stats = [
    { value: "20", unit: "本以上", label: "業務システムの開発", note: "今も社内で運用中" },
    { value: "約30", unit: "件", label: "ホームページ制作", note: "産廃・解体・遺品整理など" },
    { value: "14", unit: "年", label: "企業グループの社内SE", note: "約15社・200〜300名をほぼ一人で" },
];

export const strengths = [
    {
        title: "中小企業の困りごとを、内側から知っています",
        text: "企業グループの社内SEとして、14年間ほぼ一人で、システム開発からパソコンやネットワークの管理まで担当してきました。「IT担当がいない会社」で何に困るのかを、身をもって知っています。",
    },
    {
        title: "専門用語を使わずに、ご説明します",
        text: "ITが苦手な経営者の方や、パソコンに不慣れな現場の方と何度もお話ししながら作ってきました。「何を頼めばいいのかわからない」という段階からご相談ください。",
    },
    {
        title: "必要な機能だけに絞って、作ります",
        text: "今の業務をじっくり伺って、本当に必要なものだけをご提案します。AIの開発ツールも使って作業時間を短くし、その分お求めやすい価格にしています。",
    },
];

export const flow = [
    { title: "ご相談", text: "今の業務の流れや、困っていることをお聞かせください。書類やExcelがあれば見せていただくと話が早いです。" },
    { title: "お見積り", text: "必要な機能を整理して、金額と期間をお伝えします。ここまでは無料です。" },
    { title: "制作", text: "画面の案をお見せしながら作ります。途中で確認していただけるので、イメージと違うものはできません。" },
    { title: "納品・公開", text: "サーバーへの設置や公開まで行い、使い方をご説明します。操作説明書もお渡しします。" },
    { title: "その後のサポート", text: "納品後の不具合は無料で直します。機能の追加や保守もご相談ください。" },
];

export const faqs = [
    {
        q: "ITに詳しくないのですが、相談しても大丈夫ですか？",
        a: "大丈夫です。専門用語は使わずにご説明します。「紙の申請書をなくしたい」「この集計を楽にしたい」といった、困りごとのままご相談ください。",
    },
    {
        q: "サーバーは何を使えばいいですか？",
        a: "おすすめはXserverです。サーバーとドメインはお客様名義でご契約いただき、申し込みとお支払いは手順書を見ながら行っていただきます。設定と公開はすべて代行します。お客様の持ち物になるので、将来ほかの会社に移ることになっても、そのまま持っていけて安心です。",
    },
    {
        q: "対応時間を教えてください。",
        a: "平日は18:00〜23:00、土曜は9:00〜18:00に対応しています。メッセージには原則24時間以内にお返事します。通話やオンラインでのお打ち合わせは、平日の夜または土曜で調整させてください。",
    },
    {
        q: "ココナラから依頼することもできますか？",
        a: "はい。ココナラでも同じ内容のサービスを出品しています。お支払いをココナラが預かる仕組みがあるので、初めての方はそちらからのご依頼も安心です。",
    },
];

export type SystemWork = {
    id: string;
    image: string;
    title: string;
    summary: string;
    problem: string;
    made: string[];
    effect?: string;
    tech: string;
    demoUrl?: string;
};

export const systemWorks: SystemWork[] = [
    {
        id: "approval",
        image: "/images/works/01_approval.jpg",
        title: "申請・稟議ワークフローシステム",
        summary: "紙で回していた申請書・稟議書を、ブラウザで申請・承認できるようにしたシステムです。",
        problem: "遠方の拠点の申請書は、誰かが立ち寄るついでに紙で回していたため、決裁まで1か月かかることもありました。",
        made: [
            "課長 → 部長 → 合議（複数部署）→ 社長決裁といった、多段階の承認ルート",
            "差し戻し、コメントのやり取り、見積書などの添付ファイル",
            "承認待ちの一覧と、決裁までの進み具合の表示",
        ],
        effect: "どこにいてもその場で申請・承認できるようになりました。申請・稟議の書類と会議資料の電子化をあわせて、紙を年間およそ36,000枚減らしました。",
        tech: "Laravel / Vue.js / MySQL",
        demoUrl: "/demo/approval",
    },
    {
        id: "contract",
        image: "/images/works/02_contract.jpg",
        title: "契約管理システム（産業廃棄物の委託契約）",
        summary: "産業廃棄物の収集運搬・処分の委託契約を、取引先・品目・現場ごとに管理するシステムです。",
        problem: "契約書が紙とExcelに分かれていて、更新時期の把握や、どの品目・現場が契約の対象かの確認に手間がかかっていました。",
        made: [
            "取引先、契約区分（収集運搬／処分）、品目、現場ごとの契約管理",
            "期限が近い契約の一覧表示とお知らせ",
            "契約の改訂履歴、契約書PDFの保管、契約書のひな形",
            "既存データのCSV取り込み",
        ],
        tech: "Laravel / React / TypeScript / MariaDB",
        demoUrl: "/demo/contract",
    },
    {
        id: "hr",
        image: "/images/works/03_hr.jpg",
        title: "入社手続きの書類管理システム",
        summary: "入社時に必要な書類の提出状況を、紙のチェック表からシステムに移したものです。",
        problem: "紙のチェック表では、誰のどの書類が未提出なのかがすぐにわからず、確認の手間と抜け漏れが起きやすい状態でした。",
        made: [
            "入社予定者ごとの書類チェックリストと提出状況",
            "未提出・再提出の書類の一覧",
            "口座や年金番号など、個人情報を含む書類は閲覧できる人を限定",
            "書類の提出履歴の記録",
        ],
        tech: "Laravel / React / TypeScript / MariaDB",
        demoUrl: "/demo/onboarding",
    },
    {
        id: "inquiry",
        image: "/images/works/04_inquiry.jpg",
        title: "問い合わせ・案件管理システム",
        summary: "現場が受けた問い合わせを営業部へ引き継ぎ、契約・段取り・完了までを1件の案件として共有するシステムです。",
        problem: "現場と営業の間の引き継ぎが電話やメモ頼りで、案件が今どの段階にあるのかが見えにくい状態でした。",
        made: [
            "受付 → 営業対応 → 契約 → 段取り → 完了 の流れを1件ごとに管理",
            "段階ごとの入力フォームと、引き継ぎ時のお知らせ",
            "案件の検索・絞り込みと集計",
        ],
        tech: "Next.js / TypeScript / Supabase",
        demoUrl: "/demo/inquiry",
    },
    {
        id: "monitor",
        image: "/images/works/05_monitor.jpg",
        title: "業績モニタリングシステム",
        summary: "各拠点の日々の入出荷量や設備の稼働状況を一元管理し、グラフで確認できるようにしたシステムです。",
        problem: "拠点ごとの数字がExcelでバラバラに管理されていて、全体の状況をつかむのに時間がかかっていました。",
        made: [
            "品目別・拠点別の入出荷量の日次入力",
            "設備の稼働状況の記録",
            "月次の集計、サマリー表示、グラフ表示",
            "権限に応じた入力・閲覧の切り分け",
        ],
        tech: "Laravel / React / MySQL",
        demoUrl: "/demo/monitor",
    },
    {
        id: "pl-report",
        image: "/images/works/06_pl_report.jpg",
        title: "月次帳票の自動作成ツール",
        summary: "会計ソフトや基幹システムから出したCSVを読み込むだけで、必要な帳票をExcelで作成するツールです。",
        problem: "毎月、データをExcelに貼り付けて、部門ごと・用途ごとの帳票を手作業で作り直していました。",
        made: [
            "CSVの読み込みと、部門・科目ごとの集計",
            "部門別の損益表、月次の推移表などをExcelで出力",
            "帳票の種類・レイアウト・書式を、使う人のご要望に合わせて調整",
            "ダブルクリックで使える画面付きのツール",
        ],
        tech: "Python（pandas / openpyxl）",
        demoUrl: "/demo/report",
    },
    {
        id: "shipment-report",
        image: "/images/works/07_shipment_report.jpg",
        title: "入出荷推移表の自動作成ツール",
        summary: "入出荷データ（CSV）から、品目別・拠点別の推移表と、ランク別の構成比をExcelで作成するツールです。",
        problem: "毎月の集計表を、関数を組んだExcelで手作業で作っていて、時間がかかるうえにミスが起きやすい状態でした。",
        made: [
            "品目（大分類・小分類）別、拠点別の推移表",
            "ランク別の入荷構成比",
            "期間を選んでボタンを押すだけで作れる画面付きのツール",
        ],
        tech: "Python（pandas / openpyxl）",
        demoUrl: "/demo/report",
    },
];

export type WebsiteWork = {
    id: string;
    image: string;
    industry: string;
    text: string;
};

export const websiteWorks: WebsiteWork[] = [
    { id: "kaitai", image: "/images/works/hp_kaitai.jpg", industry: "解体工事業", text: "工事の内容や料金の目安など、お客様が知りたい情報をすぐ見つけられる構成に。" },
    { id: "ihin", image: "/images/works/hp_ihin.jpg", industry: "遺品整理業", text: "初めての方でも相談しやすいよう、作業の流れと料金の目安を見やすく。" },
    { id: "metal", image: "/images/works/hp_metal.jpg", industry: "金属リサイクル", text: "取り扱い品目を探しやすくし、問い合わせにつながる導線に。" },
    { id: "kimitsu", image: "/images/works/hp_kimitsu.jpg", industry: "機密文書処理サービス", text: "サービス内容と処理の流れを伝え、見積もり依頼につなげる構成に。" },
    { id: "gs", image: "/images/works/hp_gs.jpg", industry: "ガソリンスタンド", text: "サービス内容や営業時間など、必要な情報をスマホでも見やすく。" },
    { id: "pet", image: "/images/works/hp_pet.jpg", industry: "ペットサロン", text: "個人経営のサロンの開業に合わせて、ご要望を伺いながら制作。" },
];

export const websiteIndustries = [
    "産業廃棄物処理", "金属・プラスチックのリサイクル", "解体工事", "遺品整理", "機密文書処理",
    "中古車・パーツ販売", "金属加工", "ガソリンスタンド", "ホテル", "ペットサロン", "ドローンスクール", "セミナー教室",
];

export const otherSystems = [
    "経費精算", "見積・請求書", "予算管理（部門別の月次レポート）", "社用車の予約", "スケジュール",
    "工数管理", "社内監査", "改善提案", "グループ全体のポータルサイト",
];

export const career = [
    {
        period: "2007年〜",
        title: "ソフトウェアテスター",
        text: "大判プリンタのドライバ・ファームウェアのテストを担当。不具合の原因を突き止めて開発チームに伝える仕事で、「品質を確かめる目」を身につけました。",
    },
    {
        period: "2010年〜",
        title: "プログラマー（販売管理システム）",
        text: "ソフトウェア開発会社で、販売管理システムのマスタ管理機能の設計・実装を担当。システム開発の基礎を学びました。",
    },
    {
        period: "2012年〜現在",
        title: "企業グループの社内SE",
        text: "情報システム部の立ち上げメンバーとして入社。約15社・200〜300名の企業グループで、業務システムの開発、グループ各社のホームページ制作、パソコン・ネットワークの管理、ヘルプデスクまで、ほぼ一人で担当しています。",
    },
];

export const skillGroups = [
    { label: "業務システム", items: ["Laravel / PHP", "React / Next.js", "Vue.js", "TypeScript", "MySQL / MariaDB", "Supabase"] },
    { label: "自動化", items: ["Python（pandas / openpyxl）", "Excelマクロ（VBA）", "Google Apps Script"] },
    { label: "ホームページ", items: ["WordPress", "HTML / CSS / Sass", "Tailwind CSS", "Illustrator / Photoshop"] },
    { label: "サーバー・インフラ", items: ["Linux", "Apache", "Xserver", "Vercel", "社内ネットワーク・PC管理"] },
];

export const schedule = [
    { label: "平日", value: "18:00〜23:00" },
    { label: "土曜", value: "9:00〜18:00" },
    { label: "日曜・祝日", value: "お休み" },
];

export const hobbies = ["音楽", "バスケットボール", "ウイスキー"];
