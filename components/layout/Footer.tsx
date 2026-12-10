import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="flex justify-center item-center border-t border-white/10 px-6 py-8 text-center text-sm text-white/55 md:px-10">
      Copyright &copy; {new Date().getFullYear()}&nbsp;
      <a
        href="https://kaghenijenner.com"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-white"
      >
        Kagheni Jenner
      </a>
      . {t("rights")}
    </footer>
  );
}
