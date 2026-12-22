import {
  LuBus,
  LuHouse,
  LuPlug,
  LuShoppingBag,
  LuTicket,
  LuUtensils,
} from "react-icons/lu";
import type { Category } from "../data/budget";

const icons = {
  Rent: LuHouse,
  Shopping: LuShoppingBag,
  Transport: LuBus,
  Food: LuUtensils,
  Utilities: LuPlug,
  Entertainment: LuTicket,
};

export default function CategoryIcon({ category }: { category: Category }) {
  const Icon = icons[category];
  return (
    <span className="bg-ground grid size-10 shrink-0 place-items-center rounded-full">
      <Icon size={18} aria-hidden />
    </span>
  );
}
