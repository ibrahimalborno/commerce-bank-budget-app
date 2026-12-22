import AuthShell from "../components/AuthShell";
import SignUpForm from "../components/SignUpForm";

export default function SignUp() {
  return (
    <AuthShell title="Make some room.">
      <SignUpForm />
    </AuthShell>
  );
}
