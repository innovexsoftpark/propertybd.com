import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Create a free Asset Index account to post property and car ads.",
};

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold">Create your free account</h1>
      <p className="mb-6 mt-1 text-sm text-subtle">
        It is free. You can post your first ad straight after.
      </p>
      <AuthForm mode="register" />
    </section>
  );
}
