import { appName } from "../brand";
import Prose from "../components/Prose";

export default function Terms() {
  return (
    <Prose
      title="Terms of use"
      updated="December 29, 2026"
      sections={[
        {
          heading: "What this is",
          body: (
            <p>
              {appName} is a free budgeting app and a portfolio project. It
              isn't a bank, it doesn't move money, and nothing in it is
              financial advice.
            </p>
          ),
        },
        {
          heading: "Your account",
          body: (
            <p>
              Use your own email address and keep your password to yourself. You
              can delete your account in Settings whenever you like.
            </p>
          ),
        },
        {
          heading: "Fair use",
          body: (
            <p>
              Don't try to get into other people's accounts, overload the
              service, or use it for anything illegal. Accounts that do can be
              removed.
            </p>
          ),
        },
        {
          heading: "No guarantees",
          body: (
            <p>
              The app is provided as it is. It may have mistakes, change, or go
              offline, so check important numbers with your bank and download a
              copy of anything you need to keep. As far as the law allows, we
              aren't liable for losses from using it.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If these terms change, the date at the top changes too. Using the
              app after that means you accept the new terms.
            </p>
          ),
        },
      ]}
    />
  );
}
