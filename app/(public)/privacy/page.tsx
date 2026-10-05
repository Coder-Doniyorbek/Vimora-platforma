import { StaticPage } from "@/components/static-page";import { getI18n } from "@/lib/i18n-server";
export default async function Privacy(){const {t}=await getI18n();const p=t.privacyPage;return <StaticPage eyebrow={p.eyebrow} title={p.title} description={p.sub}><div className="panel">{p.sections.map(([h,text])=><div key={h}><h2>{h}</h2><p>{text}</p></div>)}</div></StaticPage>}
