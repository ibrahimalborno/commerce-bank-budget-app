import {
  LuBus,
  LuHouse,
  LuPlug,
  LuShoppingBag,
  LuTicket,
  LuUtensils,
} from "react-icons/lu";
import { type Category, categoryColor } from "../data/budget";

const icons = {
  Rent: LuHouse,
  Shopping: LuShoppingBag,
  Transport: LuBus,
  Food: LuUtensils,
  Utilities: LuPlug,
  Entertainment: LuTicket,
};

/** The icon on a tint of the category's chart color. */
export default function CategoryIcon({ category }: { category: Category }) {
  const Icon = icons[category];
  return (
    <span
      className="grid size-11 shrink-0 place-items-center rounded-full"
      style={{
        background: `color-mix(in srgb, ${categoryColor[category]} 24%, var(--color-surface))`,
      }}
    >
      <Icon size={20} aria-hidden />
    </span>
  );
}
