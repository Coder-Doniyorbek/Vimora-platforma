import { getDict, type Dict, type Lang } from "./i18n";

export async function getI18n(): Promise<{ lang: Lang; t: Dict }> {
  return { lang: "uz", t: getDict() };
}