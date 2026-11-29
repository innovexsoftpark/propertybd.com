import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to post ads and manage your listings on Asset Index.",
};

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mb-6 mt-1 text-sm text-subtle">
        Use the email and password you signed up with.
      </p>
      <AuthForm mode="login" />
    </section>
  );
}
