import "../css/components/Voucher.css";

type VoucherStatus = "available" | "used" | "expired";

type VoucherProps = {
    voucher: {
        code: string;
        description: string;
        expiry: string;
        status?: VoucherStatus;
    };
};

const statusLabels: Record<VoucherStatus, string> = {
    available: "Còn hạn",
    used: "Đã sử dụng",
    expired: "Hết hạn",
};

export default function Voucher({ voucher }: VoucherProps) {
    const status = voucher.status ?? "available";

    return (
        <article className={`voucher-card voucher-card--${status}`}>
            <div className="voucher-card__brand" aria-hidden="true">
                <span className="voucher-card__brand-mark">%</span>
                <span className="voucher-card__brand-name">ƯU ĐÃI</span>
            </div>

            <div className="voucher-card__content">
                <div className="voucher-card__topline">
                    <span className="voucher-card__label">Mã ưu đãi</span>
                    <span className={`voucher-card__status voucher-card__status--${status}`}>
                        {statusLabels[status]}
                    </span>
                </div>
                <h3 className="voucher-card__code">{voucher.code}</h3>
                <p className="voucher-card__description">{voucher.description}</p>
                <p className="voucher-card__expiry">
                    <span aria-hidden="true">⌛</span>
                    Hạn sử dụng: {voucher.expiry}
                </p>
            </div>
        </article>
    );
}
