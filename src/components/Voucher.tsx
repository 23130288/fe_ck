import {Link, useLocation, useSearchParams} from "react-router-dom";
import {useState} from "react";
import "../css/components/Voucher.css";

type VoucherStatus = "available" | "used" | "expired";
const statusLabels: Record<VoucherStatus, string> = {
    available: "Còn hạn",
    used: "Đã sử dụng",
    expired: "Hết hạn",
};

type UserVoucher = {
    id: number;
    code: string;
    description: string;
    expiry: string;
    status: VoucherStatus;
};

export default function Voucher() {
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const subType = searchParams.get("subtype") || "all_voucher";
    const [pageState, setPageState] = useState({subType, page: 1});
    const currentPage = pageState.subType === subType ? pageState.page : 1;
    const itemsPerPage = 5;
    const filterPath = (filter: string) => location.pathname === "/wallet"
        ? `/wallet?subtype=${filter}`
        : `/user?type=voucher&subtype=${filter}`;

    const vouchers: UserVoucher[] = [
        {
            id: 1,
            code: "FLIGHT20",
            description: "Giảm 20% khi đặt vé máy bay nội địa, tối đa 500.000đ.",
            expiry: "15/12/2026",
            status: "available"
        },
        {
            id: 2,
            code: "HOTEL150",
            description: "Giảm 150.000đ cho đơn đặt phòng từ 1.000.000đ.",
            expiry: "20/12/2026",
            status: "available"
        },
        {
            id: 3,
            code: "TOUR30",
            description: "Ưu đãi cho các tour Đà Lạt, Đà Nẵng và Phú Quốc.",
            expiry: "25/12/2026",
            status: "used"
        },
        {
            id: 4,
            code: "FOOD50",
            description: "Giảm 50.000đ khi đặt dịch vụ ăn uống trong chuyến đi.",
            expiry: "10/01/2027",
            status: "available"
        },
        {
            id: 5,
            code: "WEEKEND15",
            description: "Giảm 15% cho các chuyến du lịch vào thứ 7 và chủ nhật.",
            expiry: "15/01/2027",
            status: "expired"
        },
        {
            id: 6,
            code: "WELCOME20",
            description: "Giảm 20% cho đơn đặt dịch vụ du lịch đầu tiên.",
            expiry: "31/01/2027",
            status: "available"
        }
    ];

    const filteredVouchers = vouchers.filter(item => {
        if (subType === "available_voucher") {
            return item.status === "available";
        }

        if (subType === "used_voucher") {
            return item.status === "used";
        }

        if (subType === "expired_voucher") {
            return item.status === "expired";
        }

        return true;
    });
    const totalPages = Math.ceil(filteredVouchers.length / itemsPerPage);
    const paginatedVouchers = filteredVouchers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <>
            <div className="sub_header">
                <div>
                    <h2>Voucher của tôi</h2>
                    <div className="sub_menu">
                        <div className="sub_menu_item">
                            <Link to={filterPath("all_voucher")}
                                  className={subType === "all_voucher" ? "selected" : "item"}>Tất cả</Link>
                            <Link to={filterPath("available_voucher")}
                                  className={subType === "available_voucher" ? "selected" : "item"}>Còn hạn</Link>
                            <Link to={filterPath("used_voucher")}
                                  className={subType === "used_voucher" ? "selected" : "item"}>Đã sử dụng</Link>
                            <Link to={filterPath("expired_voucher")}
                                  className={subType === "expired_voucher" ? "selected" : "item"}>Hết hạn</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="user-voucher-list">
                {paginatedVouchers.map(item => {
                    const status = item.status;
                    return (
                        <article className={`voucher-card voucher-card--${status}`} key={item.id}>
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
                                <h3 className="voucher-card__code">{item.code}</h3>
                                <p className="voucher-card__description">{item.description}</p>
                                <p className="voucher-card__expiry">
                                    <span aria-hidden="true">⌛</span>
                                    Hạn sử dụng: {item.expiry}
                                </p>
                            </div>
                        </article>
                    );
                })}
                {totalPages > 1 && (
                    <nav className="voucher-pagination" aria-label="Phân trang voucher">
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => setPageState({subType, page: currentPage - 1})}
                        >
                            Trang trước
                        </button>
                        <span>Trang {currentPage} / {totalPages}</span>
                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => setPageState({subType, page: currentPage + 1})}
                        >
                            Trang sau
                        </button>
                    </nav>
                )}
            </div>
        </>
    );
}