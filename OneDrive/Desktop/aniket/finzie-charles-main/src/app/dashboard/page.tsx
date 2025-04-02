import CalendlyAuthButton from "@/components/app/calendly-auth-button";
import { getSession } from "@/lib/getSession";
import { notFound, redirect } from "next/navigation";

const clientId = process.env.NEXT_PUBLIC_CALENDLY_CLIENT_ID;
const callbackUri = process.env.NEXT_PUBLIC_CALENDLY_REDIRECT_URI;

export default async function Dashboard({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getSession();
  if (!session?.user?.email) {
    redirect("/login");
  }

  if (session?.user.role !== "admin") {
    notFound();
  }

  // console.log(session.user.role)

  const authcode = searchParams.code as string | undefined;
  if (!authcode) {
    redirect(
      `https://auth.calendly.com/oauth/authorize?client_id=${clientId}&response_type=code&redirect_uri=${callbackUri}`,
    );
  }
  // checking id user has token
  const token = searchParams.token as string | undefined;

  if (token) {
    redirect(`/dashboard/admin?token=${token}`);
  }

  return (
    <main className="min-h-screen pt-16 space-y-3 flex flex-col justify-center items-center">
      <h1>Dashboard</h1>
      <CalendlyAuthButton token={authcode} />
    </main>
  );
}
