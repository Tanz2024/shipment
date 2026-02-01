import { useState } from "react";

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);

  return {
    message,
    show: (next: string) => setMessage(next),
    clear: () => setMessage(null)
  };
}
