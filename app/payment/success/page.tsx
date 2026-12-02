import { PaymentResult } from "@/components/payment-result";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Payment", url: "/payment/success" }];

export const dynamic = "force-dynamic";

export const metadata = pageMeta(
  "Payment result",
  "PayPal payment result for a DTGrip license bought from DZGear.",
  "/payment/success",
);

export default function PaymentSuccess({ searchParams }: { searchParams: Promise<{ token?: string; PayerID?: string }> }) {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <h1 className="font-bold">Completing your PayPal order</h1>
        <p className="lead mt-2">Hold this page open until the payment confirms.</p>
      </header>
      <PaymentResult searchParams={searchParams} />
    </article>
  );
}
