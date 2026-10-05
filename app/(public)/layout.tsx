import { Header } from "@/components/header";import { Footer } from "@/components/footer";
import { getI18n } from "@/lib/i18n-server";
export default async function PublicLayout({children}:{children:React.ReactNode}){const {t}=await getI18n();return <><Header t={t.nav}/><main>{children}</main><Footer t={t.footer}/></>}
