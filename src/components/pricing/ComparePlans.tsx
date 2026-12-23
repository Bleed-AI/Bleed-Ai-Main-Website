"use client";

import { useState } from "react";
import {
  customiseHref,
  HYBRID_PACKAGE,
  itemsSlotCount,
  money,
  OUTBOUND_SPECIALIST,
  outcomeById,
  PACKAGES,
  priceFor,
  RECOMMENDED_SIZES,
  slotById,
  monthlyFor,
  freeSlots,
  unitLabel,
  type PackageItem,
} from "@/lib/slots";

const SIZES = [4, 5, 6, 8, 10, 12];

type Row = { id: string; name: string; pkg: string; items: PackageItem[] };

const ROWS: Row[] = [
  ...PACKAGES.map((p) => ({ id: p.id, name: p.name, pkg: outcomeById(p.outcome).title, items: p.items })),
  { id: HYBRID_PACKAGE.id, name: HYBRID_PACKAGE.name, pkg: "More than one package", items: HYBRID_PACKAGE.items },
];

function Lines({ items }: { items: PackageItem[] }) {
  return (
    <ul className="pr-cmp-lines">
      {items.map((it) => (
        <li key={it.slot}>
          <b>
            {(it.qty ?? 1) > 1 ? `${it.qty} x ` : ""}
            {slotById(it.slot).name}
          </b>
          <span>{monthlyFor(it.slot, it.qty)}</span>
        </li>
      ))}
    </ul>
  );
}

/** "Compare all plans": closed by default, opens in place. Table on desktop, one accordion line per plan on phones. */
export default function ComparePlans() {
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const S = OUTBOUND_SPECIALIST;

  return (
    <section className="sec" id="compare">
      <div className="sec-inner">
        <button type="button" className="pr-toggle" aria-expanded={open} aria-controls="compare-panel" onClick={() => setOpen((v) => !v)}>
          <span>{open ? "Hide the comparison" : "Compare all plans"}</span>
          <span aria-hidden="true" className="pr-toggle-mark">
            {open ? "\u2212" : "+"}
          </span>
        </button>

        <div id="compare-panel" hidden={!open} className="pr-panel">
          <div className="pr-cmp-bar">
            <p className="pr-fine">Every plan, every service, in full.</p>
            <button type="button" className="pr-link pr-only-phone" onClick={() => setAll((v) => !v)}>
              {all ? "Close all" : "Expand all"}
            </button>
          </div>

          <table className="pr-cmp">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Package</th>
                <th scope="col">Services</th>
                <th scope="col">A month</th>
                <th scope="col">What is in it</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => {
                const n = itemsSlotCount(r.items);
                return (
                  <tr key={r.id}>
                    <th scope="row">{r.name}</th>
                    <td>{r.pkg}</td>
                    <td>{n}</td>
                    <td className="pr-cmp-price">{money(priceFor(n))}</td>
                    <td>
                      <Lines items={r.items} />
                      <a className="pr-link" href={customiseHref(r.id)}>
                        Change a service
                      </a>
                    </td>
                  </tr>
                );
              })}
              <tr>
                <th scope="row">{S.name}</th>
                <td>Book meetings with your buyers</td>
                <td>Plan</td>
                <td className="pr-cmp-price">{money(S.launch.price)} launch month</td>
                <td>
                  <p className="pr-fine">
                    Then {S.monthly.map((m) => `${money(m.price)}`).join(", ")} a month, by level.{" "}
                    <a href="/outbound/#packages">See the levels</a>
                  </p>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="pr-cmp-list">
            {ROWS.map((r) => {
              const n = itemsSlotCount(r.items);
              return (
                <details key={r.id} open={all} className="pr-cmp-item">
                  <summary>
                    <span>{r.name}</span>
                    <span>{money(priceFor(n))}</span>
                  </summary>
                  <p className="pr-fine">
                    {r.pkg}. {unitLabel(n)}.
                  </p>
                  <Lines items={r.items} />
                  <a className="pr-link" href={customiseHref(r.id)}>
                    Change a service
                  </a>
                </details>
              );
            })}
            <details open={all} className="pr-cmp-item">
              <summary>
                <span>{S.name}</span>
                <span>{money(S.launch.price)} launch month</span>
              </summary>
              <p className="pr-fine">
                Then {S.monthly.map((m) => money(m.price)).join(", ")} a month, by level. <a href="/outbound/#packages">See the levels</a>
              </p>
            </details>
          </div>

          <h3 className="pr-cmp-h">What a plan costs</h3>
          <ul className="pr-prices">
            {SIZES.map((n) => (
              <li key={n}>
                <b>{unitLabel(n)}</b>
                <span>{money(priceFor(n))}</span>
                <em>
                  {freeSlots(n)} free{RECOMMENDED_SIZES.includes(n) ? ", recommended" : ""}
                </em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
