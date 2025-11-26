"use client";

import { useAuthActions } from "@/context/useAuthActions";
import { useAuthValues } from "@/context/useAuthValues";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const { clearToken } = useAuthActions();
  const { token, isInitialized, role } = useAuthValues();

  useEffect(() => {
    if (!isInitialized) {
      return;
    }
  }, [role, router, isInitialized]);

  if (!isInitialized) {
    return null;
  }

  if (!token) {
    return null;
  }

  return (
    <div>
      You have token
      <button
        onClick={() => {
          clearToken();
          router.push("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}
