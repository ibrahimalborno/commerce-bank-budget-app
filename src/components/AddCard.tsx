import { type FormEvent, useState } from "react";
import { type PayCard, cardColors, networks } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import CardFace from "./CardFace";
import Modal from "./Modal";

const colors = Object.keys(cardColors) as PayCard["color"][];

export default function AddCard({ onClose }: { onClose: () => void }) {
  const { cards, update } = useBudget();
  const [card, setCard] = useState<Omit<PayCard, "id">>({
    name: "",
    kind: "Debit",
    network: "Visa",
    last4: "",
    color: colors[cards.length % colors.length],
  });
  const change = (part: Partial<PayCard>) =>
    setCard((c) => ({ ...c, ...part }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = card.name.trim();
    update(
      { cards: [...cards, { ...card, name, id: crypto.randomUUID() }] },
      `Added ${name}`,
    );
    onClose();
  };

  return (
    <Modal title="Add a card" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="mx-auto max-w-72">
          <CardFace card={card} />
        </div>
        <div>
          <label htmlFor="card-name" className="field-label">
            Card name
          </label>
          <input
            id="card-name"
            className="field"
            placeholder="Groceries card"
            maxLength={20}
            pattern=".*\S.*"
            title="Give the card a name"
            required
            value={card.name}
            onChange={(e) => change({ name: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="card-last4" className="field-label">
            Last 4 digits
          </label>
          <input
            id="card-last4"
            className="field"
            inputMode="numeric"
            autoComplete="off"
            pattern="[0-9]{4}"
            title="Enter exactly 4 digits"
            maxLength={4}
            required
            aria-describedby="card-help"
            value={card.last4}
            onChange={(e) =>
              change({ last4: e.target.value.replace(/\D/g, "") })
            }
          />
          <p id="card-help" className="text-muted mt-1.5 text-sm">
            We never ask for the full number, expiry date or security code.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="card-kind" className="field-label">
              Type
            </label>
            <select
              id="card-kind"
              className="field"
              value={card.kind}
              onChange={(e) =>
                change({ kind: e.target.value as PayCard["kind"] })
              }
            >
              <option>Debit</option>
              <option>Credit</option>
            </select>
          </div>
          <div>
            <label htmlFor="card-network" className="field-label">
              Network
            </label>
            <select
              id="card-network"
              className="field"
              value={card.network}
              onChange={(e) =>
                change({ network: e.target.value as PayCard["network"] })
              }
            >
              {networks.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>
        <fieldset>
          <legend className="field-label">Color</legend>
          <div className="flex gap-2">
            {colors.map((c) => (
              <label key={c} className="cursor-pointer">
                <input
                  type="radio"
                  name="card-color"
                  aria-label={c}
                  className="peer sr-only"
                  checked={card.color === c}
                  onChange={() => change({ color: c })}
                />
                <span
                  className="peer-checked:outline-ink peer-focus-visible:outline-brand block size-11 rounded-full outline-offset-2 peer-checked:outline-3 peer-focus-visible:outline-3"
                  style={{ background: cardColors[c] }}
                />
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="btn btn-brand w-full">
          Add card
        </button>
      </form>
    </Modal>
  );
}
