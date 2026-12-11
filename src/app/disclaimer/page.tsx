import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "免责声明 | 塔塔支付系统",
  description:
    "关于本网站及塔塔支付系统的正式声明:本服务为独立运营的第三方服务,并不是印度塔塔集团官方渠道,与印度塔塔集团(Tata Group)、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
  robots: "index, follow",
  alternates: {
    canonical: "https://tata.sb/disclaimer",
  },
  openGraph: {
    title: "免责声明 | 塔塔支付系统",
    description:
      "本网站及塔塔支付系统为独立运营的第三方服务,与印度塔塔集团(Tata Group)、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
    url: "https://tata.sb/disclaimer",
    siteName: "塔塔支付系统",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "免责声明 | 塔塔支付系统",
    description:
      "本网站及塔塔支付系统为独立运营的第三方服务,与印度塔塔集团(Tata Group)、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-ink-950 text-slate-300">
      <header className="border-b border-white/[0.07] bg-ink-950/60">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-3 md:h-14 md:px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-6 w-6 grid-cols-2 gap-0.5 border border-white/15 bg-white/[0.04] p-1">
              <span className="bg-brand-500" />
              <span className="bg-white" />
              <span className="bg-white/25" />
              <span className="bg-brand-400/70" />
            </span>
            <span className="font-mono text-sm font-medium tracking-tight text-white md:text-base">
              tata.sb
            </span>
          </Link>
        </div>
      </header>

      <section className="border-b border-white/[0.07] bg-gradient-to-br from-brand-950/50 via-ink-950 to-ink-950 pt-20 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-brand-400 transition-colors hover:text-brand-300 md:text-base"
          >
            <ArrowLeft className="mr-2 h-4 w-4 md:h-5 md:w-5" />
            返回首页
          </Link>
          <h1 className="mt-6 bg-gradient-to-b from-white from-40% to-brand-300 bg-clip-text text-4xl font-bold leading-tight text-transparent md:mt-8 md:text-5xl">
            免责声明
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
            本声明旨在就本网站及「塔塔支付系统」的运营性质与品牌关系作出正式说明,避免产生误解。
          </p>
          <p className="mt-4 text-sm text-slate-500">更新日期:2026年12月11日</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 leading-relaxed text-slate-300 sm:px-6 lg:px-8">
          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">一、独立运营的第三方服务</h2>
            <p>
              本网站(https://tata.sb,以下简称「本网站」)以及以「塔塔支付系统」名义提供的相关系统与服务,由本网站运营方独立开发、独立运营并独立承担相应责任,属于独立运营的第三方支付技术服务。本网站及「塔塔支付系统」并非印度塔塔公司或印度塔塔集团的官方网站、官方机构、官方业务渠道或官方产品。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">二、与印度塔塔集团不存在关联</h2>
            <p>
              本网站及「塔塔支付系统」与印度塔塔集团(Tata Group)、Tata Sons Private Limited(Tata Sons)及其子公司、关联公司、分支机构或授权代表之间,不存在任何隶属、控股、授权、许可、代理、赞助、代言或合作伙伴关系。任何第三方均不得将本网站或「塔塔支付系统」理解为上述主体的官方渠道、授权合作方、关联企业或下属机构。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">三、名称仅为中文品牌标识</h2>
            <p>
              「塔塔支付系统」仅为面向中文用户使用的品牌名称,用于标识本网站所提供的独立第三方服务。采用该中文名称,并不表示本网站已获得印度塔塔集团(Tata Group)、Tata Sons 或其他使用「Tata」或「塔塔」字样之主体的授权,也不表示本网站与上述主体存在任何法律上的关联。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">四、商标与知识产权</h2>
            <p>
              「Tata」「塔塔」、Tata Group、Tata Sons 以及其他可能在本网站或本声明中被提及的相关名称、标识与商标,均归其各自权利人所有。本网站提及上述名称,仅为澄清本服务与上述主体不存在关联,不构成对相关商标或商号的使用许可,亦不表示上述权利人对本网站予以认可、赞助或与本网站存在合作。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">五、请通过官方渠道核实</h2>
            <p>
              如您需要与印度塔塔集团(Tata Group)或其关联公司开展业务或核实官方信息,请直接通过其官方渠道进行联系与确认,请勿将本网站作为其官方入口或授权服务窗口。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-white">六、联系我们</h2>
            <p>
              如您对本声明有任何疑问,可通过本网站公布的官方 Telegram 客服{" "}
              <a
                href="https://t.me/zfxt5"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-400 hover:text-brand-300"
              >
                @zfxt5
              </a>{" "}
              与我们联系。
            </p>
          </div>
        </div>
      </section>

      <Footer locale="zh" />
    </main>
  );
}
