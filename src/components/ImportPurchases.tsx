import { type ChangeEvent, useState } from "react";
import { inDateOrder } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import {
  type Columns,
  findTable,
  guessSign,
  parseCsv,
  readPurchases,
} from "../lib/csv";
import { money, shortDate } from "../lib/format";
import { sum } from "../lib/summary";
import Modal from "./Modal";

type Table = NonNullable<ReturnType<typeof findTable>>;

const MAX_ROWS = 5000;

/** Reads a bank's CSV file here in the browser and adds its purchases. */
export default function ImportPurchases({ onClose }: { onClose: () => void }) {
  const { cards, expenses, today, update } = useBudget();
  const [table, setTable] = useState<Table | null>(null);
  const [columns, setColumns] = useState<Columns | null>(null);
  const [sign, setSign] = useState<"negative" | "positive">("negative");
  const [cardId, setCardId] = useState(cards[0]?.id ?? "");
  const [error, setError] = useState("");

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const found = findTable(parseCsv(await file.text()));
    const problem = !found
      ? "We couldn't find date and amount columns. Check that this is a CSV file from your bank."
      : found.rows.length > MAX_ROWS
        ? "That file has more than 5,000 rows. Download a shorter date range and try again."
        : "";
    setError(problem);
    setTable(problem ? null : found);
    if (!found || problem) return;
    setColumns(found.columns);
    setSign(guessSign(found.rows, found.columns.amount));
  };

  const result =
    table && columns
      ? readPurchases(table.rows, columns, sign, expenses, today)
      : null;
  const count = result?.purchases.length ?? 0;

  const handleImport = () => {
    if (!result) return;
    update(
      {
        expenses: inDateOrder([
          ...expenses,
          ...result.purchases.map((p) => ({
            ...p,
            id: crypto.randomUUID(),
            cardId: cardId || null,
          })),
        ]),
      },
      `Imported ${count} ${count === 1 ? "purchase" : "purchases"}`,
    );
    onClose();
  };

  return (
    <Modal title="Import purchases" onClose={onClose}>
      <div className="space-y-5">
        <div>
          <label htmlFor="csv-file" className="field-label">
            CSV file from your bank
          </label>
          <input
            id="csv-file"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFile}
            aria-describedby="csv-help"
            className="file:bg-soft file:text-ink w-full file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:px-5 file:font-semibold"
          />
          <p id="csv-help" className="text-muted mt-2 text-sm">
            On your bank's website, look for "Download" or "Export" near your
            transactions. The file is read on this device, and only the
            purchases below are added.
          </p>
        </div>
        {error && (
          <p role="alert" className="text-alert font-semibold">
            {error}
          </p>
        )}

        {table && columns && result && (
          <>
            <div className="grid grid-cols-2 gap-3">
              {(["seller", "amount"] as const).map((key) => (
                <div key={key}>
                  <label htmlFor={`csv-${key}`} className="field-label">
                    {key === "seller" ? "Shop column" : "Amount column"}
                  </label>
                  <select
                    id={`csv-${key}`}
                    className="field"
                    value={columns[key]}
                    onChange={(e) => {
                      const at = Number(e.target.value);
                      setColumns({ ...columns, [key]: at });
                      if (key === "amount") setSign(guessSign(table.rows, at));
                    }}
                  >
                    {columns[key] < 0 && <option value={-1}>Choose</option>}
                    {table.header.map((name, i) => (
                      <option key={i} value={i}>
                        {name || `Column ${i + 1}`}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <div>
                <label htmlFor="csv-sign" className="field-label">
                  Purchases are
                </label>
                <select
                  id="csv-sign"
                  className="field"
                  value={sign}
                  onChange={(e) => setSign(e.target.value as typeof sign)}
                >
                  <option value="negative">Minus amounts</option>
                  <option value="positive">Plus amounts</option>
                </select>
              </div>
              <div>
                <label htmlFor="csv-card" className="field-label">
                  Paid with
                </label>
                <select
                  id="csv-card"
                  className="field"
                  value={cardId}
                  onChange={(e) => setCardId(e.target.value)}
                >
                  {cards.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                  <option value="">Cash or other</option>
                </select>
              </div>
            </div>

            <div aria-live="polite">
              <p className="flex justify-between gap-4 font-semibold">
                <span>
                  {count} new {count === 1 ? "purchase" : "purchases"}
                </span>
                <span>{money(sum(result.purchases.map((p) => p.price)))}</span>
              </p>
              <p className="text-muted text-sm">
                {[
                  result.duplicates && `${result.duplicates} already added`,
                  result.unreadable && `${result.unreadable} couldn't be read`,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              <ul className="divide-line mt-2 divide-y text-sm">
                {result.purchases.slice(0, 4).map((p, i) => (
                  <li key={i} className="flex gap-3 py-2">
                    <span className="text-muted w-14 shrink-0">
                      {shortDate(p.date)}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{p.seller}</span>
                    <span className="text-muted">{p.category}</span>
                    <span className="font-semibold tabular-nums">
                      {money(p.price)}
                    </span>
                  </li>
                ))}
              </ul>
              {count > 4 && (
                <p className="text-muted text-sm">and {count - 4} more</p>
              )}
            </div>
            <button
              type="button"
              className="btn btn-brand w-full"
              disabled={count === 0}
              onClick={handleImport}
            >
              Import {count || ""}
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
