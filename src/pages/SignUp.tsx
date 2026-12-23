import AuthShell from "../components/AuthShell";
import SignUpForm from "../components/SignUpForm";

export default function SignUp() {
  return (
    <AuthShell title="Create your account">
      <SignUpForm />
    </AuthShell>
  );
}
