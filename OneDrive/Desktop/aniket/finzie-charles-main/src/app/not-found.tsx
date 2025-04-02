"use client";
import { HomeIcon, FaceIcon } from "@radix-ui/react-icons";
import type { Metadata } from "next";
import { Button } from "../components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UndoIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Not Found - ContentAgency",
  description:
    "The page you're looking for doesn't exist or has been moved. Let's get you back on track.",
};

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md text-center">
        <FaceIcon className="mx-auto h-12 w-12 text-smalt-blue-900" />
        <h1 className="mt-4 text-smalt-blue-900 text-3xl font-bold tracking-tight sm:text-4xl">
          Oops, page not found !
        </h1>
        <p className="mt-2 text-muted-foreground text-sm text-smalt-blue-700">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="">
            <Button className="gap-2 bg-gradient-to-b from-smalt-blue-500 to-smalt-blue-600 rounded-xl text-white shadow">
              <HomeIcon className="w-3.5 h-3.5" />
              Go to Home
            </Button>
          </Link>
          <Button
            className="gap-2 bg-gradient-to-b from-smalt-blue-500 to-smalt-blue-600 rounded-xl text-white shadow"
            onClick={() => router.back()}
          >
            <UndoIcon className="w-3.5 h-3.5" />
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
