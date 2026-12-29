import { Link } from "react-router";
import { appName, sourceUrl } from "../brand";
import Prose from "../components/Prose";

export default function Privacy() {
  return (
    <Prose
      title="Privacy policy"
      updated="December 29, 2026"
      sections={[
        {
          heading: "What we store",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>Your name and email address.</li>
              <li>
                Your password, hashed with bcrypt, so nobody can read it back.
              </li>
              <li>
                What you put in your budget: purchases, limits, bills, goals,
                and each card's name, type, network and last four digits.
              </li>
            </ul>
          ),
        },
        {
          heading: "What we never ask for",
          body: (
            <p>
              Full card numbers, bank logins, your address or your phone number.
              Please don't type them into a purchase or a card name either.
            </p>
          ),
        },
        {
          heading: "Bank files",
          body: (
            <p>
              A CSV file you import is read in your browser. The file itself is
              never uploaded. Only the purchases you choose to import are added
              to your budget.
            </p>
          ),
        },
        {
          heading: "The demo",
          body: (
            <p>
              Without an account, your changes are kept in your own browser and
              aren't sent to us.
            </p>
          ),
        },
        {
          heading: "Cookies and tracking",
          body: (
            <p>
              There are no ads, trackers or tracking cookies. Your browser's
              storage keeps you signed in and remembers your settings.
            </p>
          ),
        },
        {
          heading: "Who else handles your data",
          body: (
            <p>
              The companies that host the app and its database process it on our
              behalf, and may keep short technical logs such as IP addresses. We
              don't sell your data or share it with anyone else.
            </p>
          ),
        },
        {
          heading: "Taking it with you, or deleting it",
          body: (
            <p>
              In{" "}
              <Link to="/settings" className="text-link">
                Settings
              </Link>{" "}
              you can download everything in your budget, or delete your
              account. Deleting removes your account and budget from the
              database right away.
            </p>
          ),
        },
        {
          heading: "Questions",
          body: (
            <p>
              {appName} is run by one person as a portfolio project. Ask on{" "}
              <a href={`${sourceUrl}/issues`} className="text-link">
                GitHub
              </a>
              . Questions there are public, so leave out personal details.
            </p>
          ),
        },
      ]}
    />
  );
}
