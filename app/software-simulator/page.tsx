import type { Metadata } from "next";
import { Simulator } from "@/components/simulator";

export const metadata: Metadata = {
  title: "Interactive DTGrip UI demo",
  description: "Click through the real DTGrip interface: ink channel, per-channel ink limits, tone curve, ICC profile, printer and white ink panels.",
};

export default function SimulatorPage() {
  return (
    <article className="py-6">
      <h1 className="text-3xl font-bold">Try the DTGrip interface</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        This is a working replica of the DTGrip window — the same panels you get when you install it.
        Click the bottom tabs (Layout / Printer / Color / White), change an ink limit, move the tone
        curve point, switch artwork. Nothing here is a screenshot; it responds.
      </p>
      <div className="mt-6">
        <Simulator />
      </div>
    </article>
  );
}
