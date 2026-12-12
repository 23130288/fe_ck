export type VoucherStatus = "available" | "used" | "expired";

export default interface Voucher {
    id: number;
    code: string;
    description: string;
    expiry: string;
    status: VoucherStatus;
}