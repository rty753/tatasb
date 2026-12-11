import Link from "next/link";

const FOOTER_DISCLAIMER_ZH =
  "本网站及「塔塔支付系统」为独立运营的第三方服务,并不是印度塔塔集团(Tata Group)官方渠道,与 Tata Sons 及其关联公司无隶属、授权或合作关系;名称仅为中文品牌,相关名称及商标归其各自权利人所有。";

export default function Footer({ locale = "zh" }: { locale?: string }) {
  const isZh = locale !== "en";
  const copyrightText = isZh
    ? "© 2026 塔塔支付系统 - 塔塔支付科技 - 专业塔塔支付系统解决方案提供商"
    : "© 2026 Payment Gateway System — Professional Payment Solutions Provider";

  return (
    <footer className="mt-14 border-t border-white/[0.07] md:mt-28">
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        {isZh ? (
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs text-slate-500">{copyrightText}</p>
            <p className="max-w-4xl text-xs leading-relaxed text-slate-500">
              {FOOTER_DISCLAIMER_ZH}{" "}
              <Link
                href="/disclaimer"
                className="underline underline-offset-2 hover:text-slate-300"
              >
                查看免责声明
              </Link>
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs text-slate-500">{copyrightText}</p>
          </div>
        )}
      </div>
    </footer>
  );
}
