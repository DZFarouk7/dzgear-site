import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Terms", url: "/terms" }];

export const metadata = pageMeta(
  "Terms & License — DTGrip",
  "DTGrip license terms at DZGear: one-time license, machine transfers, trial limits, the $50/hour remote service, refunds and warranty.",
  "/terms",
);

export default function Terms() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <h1 className="font-bold">Terms &amp; License</h1>
        <p className="lead mt-1">Last updated: 2026-11-25</p>
      </header>

      <div className="article mt-5 text-sm">
        <h2 className="text-lg font-semibold">License</h2>
        <p className="mt-2">
          The $150 DTGrip license is a one-time perpetual license for one business machine at a time, covering
          both Windows and macOS builds. You may transfer the license between your own machines; deauthorize the
          old machine through the contact page before activating a new one. Resale or transfer to another
          business is not permitted.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Trial</h2>
        <p className="mt-2">
          The trial runs a limited number of jobs so you can verify printer support and queue behavior. It is
          not a production license, and trial use is subject to the same terms as the paid license.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Support</h2>
        <p className="mt-2">
          Email support is included with the license at no charge. Hands-on remote work on your machine —
          setup, printer mapping, profile, and troubleshooting — is a service billed at $50 per hour, minimum
          one hour, and only for time actually worked. If we cannot make the machine work because of a hardware
          fault, a clogged head, or a printer the software does not support, we tell you honestly and do not
          charge for that hour.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Refunds</h2>
        <p className="mt-2">
          If we cannot make your printer work after a support session, the license fee is refunded. Refunds are
          not issued after successful setup and testing. Consumables, ink and hardware are never covered.
        </p>

        <h2 className="mt-5 text-lg font-semibold">No warranty beyond function</h2>
        <p className="mt-2">
          DTGrip is supplied as-is. It is not authorized by printer manufacturers, and service-mode or
          counter-related features are used at your own risk. We will not perform actions that damage your
          machine, and we will tell you when a repair is required instead of a setting change.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Contact</h2>
        <p className="mt-2">Any question about these terms: the <Link href="/contact" className="text-primary">contact page</Link>.</p>
      </div>
    </article>
  );
}
