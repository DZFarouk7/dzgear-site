import { Breadcrumb, pageMeta } from "@/components/seo";
import { Simulator } from "@/components/simulator";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Interactive UI", url: "/software-simulator" }];

export const metadata = pageMeta(
  "Interactive DTGrip UI demo",
  "Click through the real DTGrip interface: ink channel, per-channel ink limits, tone curve, ICC profile, printer and white ink panels.",
  "/software-simulator",
);

export default function SimulatorPage() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">Interactive demo</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Try the DTGrip interface</h1>
        <p className="lead mt-2">
        A working replica of the DTGrip window — the same panels you get when you install it. Click the
        bottom tabs (Layout / Printer / Color / White), change an ink limit, move the tone curve point,
        switch artwork. Nothing here is a screenshot; it responds.
      </p>
      </header>
      <div className="mt-6 sim-frame"><Simulator /></div>
    </article>
  );
}
