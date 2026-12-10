import { getTranslations } from "next-intl/server";

export default async function Register() {
  const t = await getTranslations("Auth");

  return <div>{t("registerPage")}</div>;
}
