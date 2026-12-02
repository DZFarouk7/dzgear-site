import { Breadcrumb } from "@/components/seo";
import { Card, CardGrid, Btn } from "@/components/ui";

export const metadata = {
  title: "Pricing — DTGrip license ($150)",
  description: "DTGrip license pricing at DZGear: $150 one-time for Windows and macOS, with printer support included. No setup or subscription fees.",
};

export default function Pricing() {
  return (
    <article>
      <Breadcrumb items={[{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing" }]} />

      <div className="card mt-5">
        <p className="card-title">DTGrip license &mdash; $150</p>
        <p className="card-body">
          One-time payment for one machine. Windows and macOS. Includes support from DZGear, the full feature
          set (ink limits, colour curves, white settings, layout, profiles) and the version you install.
        </p>
        <div className="mt-4">
          <Btn href="/contact?subject=DTGrip%20license" primary>Get the license</Btn>
        </div>
      </div>

      <CardGrid>
        <Card title="Support is included" body="Send us your printer model and the error and we work it with you, on your machine, at no extra charge. No setup fee, no hourly rate, no subscription." />
        <Card title="What we do not sell" body="No paid trial, no per-day access, no hardware. Ink, heads and main tanks are not covered by a software license." />
        <Card title="Machine transfers" body="A license runs on one machine at a time. Moving it to a new computer is fine — tell us and we re-register it." />
      </CardGrid>
    </article>
  );
}
