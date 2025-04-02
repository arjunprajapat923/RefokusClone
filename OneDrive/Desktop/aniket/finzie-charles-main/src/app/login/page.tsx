import LoginForm from "@/components/app/login-form";
import { getSession } from "@/lib/getSession";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Access your account on Theopraxhr. Secure login for our valued customers.",
};

export default async function Login() {
  const session = await getSession();
  const user = session?.user;
  if (user) redirect("/");
  return (
    <div className="min-h-screen flex justify-center items-center">
      <LoginForm />
    </div>
  );
}
