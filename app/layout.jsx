import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "kiso 麻布十番｜東京・麻布十番・店舗案内", "description": "麻布十番駅から徒歩約5分。kisoは出汁を軸に、和食・フレンチ・中華の技法を取り入れる季節の料理店です。コースでもアラカルトでも、その日の食事に合わせて。カウンターのほか、完全個室・半個室を備えています。", "alternates": {"canonical": "https://kiso-azabu-juban.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "kiso 麻布十番｜東京・麻布十番", "description": "麻布十番駅から徒歩約5分。kisoは出汁を軸に、和食・フレンチ・中華の技法を取り入れる季節の料理店です。コースでもアラカルトでも、その日の食事に合わせて。カウンターのほか、完全個室・半個室を備えています。", "url": "https://kiso-azabu-juban.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://kiso-azabu-juban.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "kiso 麻布十番", "description": "麻布十番駅から徒歩約5分。kisoは出汁を軸に、和食・フレンチ・中華の技法を取り入れる季節の料理店です。コースでもアラカルトでも、その日の食事に合わせて。カウンターのほか、完全個室・半個室を備えています。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"kiso 麻布十番｜創作和食×フレンチ", openGraph:{...originalMetadata.openGraph,title:"kiso 麻布十番｜創作和食×フレンチ"},twitter:{...originalMetadata.twitter,title:"kiso 麻布十番｜創作和食×フレンチ"}};
