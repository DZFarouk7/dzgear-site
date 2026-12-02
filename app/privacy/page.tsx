import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Privacy", url: "/privacy" }];

export const metadata = pageMeta(
  "Privacy Policy",
  "What DZGear collects on dzgear.com: contact details you send us, cookies and local storage, and what we never collect.",
  "/privacy",
);

export default function Privacy() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <h1 className="font-bold">Privacy Policy</h1>
        <p className="lead mt-1">Last updated: 2026-11-25</p>
      </header>

      <div className="article mt-5 text-sm">
        <p>
          DZGear collects the minimum needed to run this site and answer you: the name, email and message you
          submit through the <Link href="/contact" className="text-primary">contact page</Link>, used only to answer
          your request. We keep that record for as long as the conversation is open, then delete it on request.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Cookies and local storage</h2>
        <p className="mt-2">
          This site uses first-party cookies and browser local storage only to keep the page working and
          remember simple preferences. No advertising trackers, no third-party analytics profiles, and no data
          sold or shared for marketing.
        </p>

        <h2 className="mt-5 text-lg font-semibold">Support sessions</h2>
        <p className="mt-2">
          During a support session we only see the screen you share, and the session ends when you close it. We
          do not install remote access tools you did not agree to, and we do not store your printer serials or
          artwork beyond what is needed to solve the problem you asked about.
        </p>

        <h2 className="mt-5 text-lg font-semibold">What we never collect</h2>
        <p className="mt-2">Payment card data (processed by the payment provider), customer artwork archives, or
          anything not tied to the request you sent.</p>

        <p className="mt-5">Questions: <Link href="/contact" className="text-primary">contact page</Link>.</p>
      </div>
    </article>
  );
}
