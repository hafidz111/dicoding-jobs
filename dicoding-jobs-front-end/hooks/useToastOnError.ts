"use client";

import { useEffect } from "react";
import { useToast } from "@/components/ui/Toast";
import { getErrorMessage } from "@/lib/api/errors";

export function useToastOnError(
  isError: boolean,
  error: unknown,
  fallback: string,
) {
  const toast = useToast();

  useEffect(() => {
    if (isError) {
      toast.error(getErrorMessage(error, fallback));
    }
  }, [isError, error, toast, fallback]);
}
