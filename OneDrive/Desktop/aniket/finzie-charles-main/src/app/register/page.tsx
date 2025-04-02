import RegisterForm from "../../components/app/register-form";
import { getSession } from "@/lib/getSession";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Join us at Theopraxhr. Create an account to access exclusive features and services.",
};

export default async function RegisterPage() {
  const session = await getSession();
  const user = session?.user;
  if (user) redirect("/");

  return (
    <main className="flex justify-center items-center min-h-[100vh]">
      <div className="p-3 mt-20 mb-10 w-full flex justify-center items-center">
        <RegisterForm />
      </div>
    </main>
  );
}
