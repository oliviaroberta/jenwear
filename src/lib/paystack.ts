import PaystackPop from "@paystack/inline-js";
import type { CheckoutFormValues } from "@/store/CartContext";

type CheckoutItemPayload = {
  id: string;
  size?: string;
  shade?: string;
  quantity: number;
};

type InitializeTransactionPayload = {
  customer: CheckoutFormValues;
  items: CheckoutItemPayload[];
};

type InitializeTransactionResponse = {
  accessCode: string;
  reference: string;
};

type VerifyTransactionResponse = {
  paid: boolean;
  reference: string;
  status: string;
  /** Set when the payment could not be matched to the order (see api/paystack/confirm.js). */
  message?: string;
  transaction?: {
    id?: number | string;
    paidAt?: string;
    channel?: string;
  };
};

type PaystackCallbacks = {
  onSuccess: (transaction: {
    reference: string;
    message?: string;
    id?: number | string;
  }) => Promise<void> | void;
  onCancel?: () => void;
  onError?: (error: { message: string }) => void;
  onLoad?: (response: {
    id: number;
    accessCode: string;
    customer: Record<string, unknown>;
  }) => void;
};

async function readJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & {
    message?: string;
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.message || data.error || "Request failed.");
  }
  return data;
}

export async function initializePaystackTransaction(
  payload: InitializeTransactionPayload,
): Promise<InitializeTransactionResponse> {
  const response = await fetch("/api/paystack/initialize", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return readJson<InitializeTransactionResponse>(response);
}

export async function verifyPaystackTransaction(
  reference: string,
): Promise<VerifyTransactionResponse> {
  const response = await fetch("/api/paystack/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reference }),
  });

  return readJson<VerifyTransactionResponse>(response);
}

export function openPaystackCheckout(
  accessCode: string,
  callbacks: PaystackCallbacks,
) {
  const popup = new PaystackPop();
  const resumeCallbacks = {
    onSuccess: callbacks.onSuccess,
    ...(callbacks.onCancel ? { onCancel: callbacks.onCancel } : {}),
    ...(callbacks.onError ? { onError: callbacks.onError } : {}),
    ...(callbacks.onLoad ? { onLoad: callbacks.onLoad } : {}),
  };

  return popup.resumeTransaction(accessCode, resumeCallbacks);
}
