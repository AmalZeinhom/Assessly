"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MoveLeft } from "lucide-react";

export default function VerifyOTPForm() {
  const searchParam = useSearchParams();
  const email = searchParam.get("email") ?? "";

  return (
    <div className="flex flex-col items-start gap-5 max-w-md">
      <div className="border border-gray-200 p-1 cursor-pointer" onClick={() => window.history.back()}>
        {" "}
        <MoveLeft size={18} />{" "}
      </div>

      <h1 className="font-inter font-extrabold text-2xl text-gray-800">
        Password Reset Sent
      </h1>

      <p className="font-mono text-md">
        We have sent a password reset link to: <br />{" "}
        <span className="text-blue-600">{email}</span>.
      </p>

      <p className="font-mono text-md">
        Please check your inbox and follow the instructions to reset your
        password.
      </p>

      <p className="text-gray-500 text-md">
        If you don&apos;t see the email within a few minutes, check your spam or
        junk folder.
      </p>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/send-email" className="text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </div>
  );
}
