import { categoryColor } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";
import Meter from "./Meter";

/** With `editable`, each limit can be changed in place. */
export default function CategoryLimits({ editable }: { editable?: boolean }) {
  const { byCategory, limits, update } = useBudget();
  return (
    <ul className={editable ? "space-y-5" : "space-y-3.5"}>
      {byCategory.map(({ category, amount, limit }) => {
        const over = amount - limit;
        return (
          <li key={category}>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <span className="font-semibold">{category}</span>
              <span className="text-right text-sm whitespace-nowrap">
                {limit === 0 ? (
                  <span className="text-muted">
                    {dollars(amount)} spent, no limit
                  </span>
                ) : over > 0 ? (
                  <strong className="text-alert">{dollars(over)} over</strong>
                ) : (
                  <span className="text-muted">
                    {dollars(limit - amount)} left
                  </span>
                )}
              </span>
              {editable && (
                <label className="ml-auto flex items-center gap-2 text-sm whitespace-nowrap">
                  <span className="max-sm:hidden">Limit</span>$
                  <input
                    type="number"
                    min="0"
                    aria-label={`${category} limit`}
                    className="field min-h-11 w-20 px-3 sm:w-24"
                    value={limit || ""}
                    onChange={(e) =>
                      update({
                        limits: {
                          ...limits,
                          [category]: Math.max(0, Number(e.target.value)),
                        },
                      })
                    }
                  />
                </label>
              )}
            </div>
            <Meter
              label={`${category} limit used`}
              value={amount}
              max={limit || amount || 1}
              color={categoryColor[category]}
            />
          </li>
        );
      })}
    </ul>
  );
}
