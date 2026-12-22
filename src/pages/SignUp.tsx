import { LuCheck } from "react-icons/lu";
import SignUpForm from "../components/SignUpForm";

const reasons = [
  "See what you have left to spend",
  "Find any expense with search and filters",
  "Compare your spending month by month",
  "Learn about money with the AI Teacher",
];

export default function SignUp() {
  return (
    <div className="bg-mint flex-1">
      <div className="wrap grid items-start gap-10 py-12 lg:grid-cols-[1fr_1.25fr] lg:py-16">
        <div className="lg:sticky lg:top-32">
          <h1 className="text-4xl font-extrabold sm:text-5xl">
            Create your account
          </h1>
          <ul className="mt-7 hidden space-y-3 text-lg lg:block">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-3">
                <LuCheck size={22} aria-hidden className="shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
