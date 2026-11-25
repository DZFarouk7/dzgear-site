import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & License — DTGrip",
  description: "DTGrip license terms: one-time license, machine transfers, trial limits, remote setup terms, refunds.",
};

export default function Terms() {
  return (
    <article className="py-6 max-w-3xl text-sm leading-relaxed">
      <h1 className="text-3xl font-bold">Terms &amp; License</h1>
      <p className="mt-2 text-muted-foreground">Last updated: 2026-11-25</p>

      <h2 className="mt-6 text-xl font-bold">License</h2>
      <p className="mt-2">
        The $150 DTGrip license is a one-time perpetual license for one business machine at a time, covering
        both Windows and macOS builds. You may transfer the license between your own machines; deauthorize the
        old machine through the contact page before activating a new one. Resale or transfer to another
        business is not permitted.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Trial</h2>
      <p className="mt-2">
        The trial runs a limited number of jobs so you can verify printer support and queue behavior. It is
        not a production license. Trial use is subject to the same terms as the paid license.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Remote setup</h2>
      <p className="mt-2">
        Remote setup is billed at $10 per booked day. A day means one working session on your machine during
        the agreed time. If the session cannot be completed because of hardware faults, clogged heads, or a
        printer the software does not support, we say so honestly and do not charge for an unusable setup.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Refunds</h2>
      <p className="mt-2">
        If we cannot make your printer work after a remote session, the license fee is refunded. Refunds are
        not issued after successful setup and testing. Consumables, ink, and hardware are never covered.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">No warranty beyond function</h2>
      <p className="mt-2">
        DTGrip is supplied as-is. It is not authorized by printer manufacturers, and service-mode or
        counter-related features are used at your own risk. We will not perform actions that damage your
        machine during a session, and we will tell you when a repair is required instead of a setting change.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Contact</h2>
      <p className="mt-2">Any question about these terms: the <a href="/contact" className="text-primary">contact page</a>.</p>
    </article>
  );
}
