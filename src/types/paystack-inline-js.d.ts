declare module "@paystack/inline-js" {
  type PaystackTransaction = {
    reference: string;
    message?: string;
    id?: number | string;
  };

  type ResumeCallbacks = {
    onSuccess?: (transaction: PaystackTransaction) => void | Promise<void>;
    onCancel?: () => void;
    onError?: (error: { message: string }) => void;
    onLoad?: (response: {
      id: number;
      accessCode: string;
      customer: Record<string, unknown>;
    }) => void;
  };

  export default class PaystackPop {
    resumeTransaction(accessCode: string, callbacks?: ResumeCallbacks): unknown;
  }
}
