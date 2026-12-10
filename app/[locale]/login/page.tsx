import { getTranslations } from "next-intl/server";

export default async function Login() {
  const t = await getTranslations("Auth");

  return <div>{t("loginPage")}</div>;
}
