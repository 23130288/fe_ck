export type SupportStatus = "processing" | "done";
export type SupportType = "refund" | "changeInfo" | "changeDate" | "other";

export default interface Support {
    id: number;
    date: string;
    orderId: string;
    supportType: SupportType;
    message?: string;
    description: string;
    status: SupportStatus;
}