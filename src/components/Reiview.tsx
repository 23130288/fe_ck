import {useEffect, useState} from "react";
import "../css/components/Reiview.css";

interface ReiviewProps {
    orderCode: string;
    onClose: () => void;
}

export default function Reiview({orderCode, onClose}: ReiviewProps) {
    const [rating, setRating] = useState(5);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="review-popup-backdrop"
            onMouseDown={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="review-popup"
                role="dialog"
                aria-modal="true"
                aria-labelledby="review-popup-title"
            >
                <button
                    type="button"
                    className="review-popup-close"
                    onClick={onClose}
                    aria-label="Đóng đánh giá"
                >
                    &times;
                </button>
                <h2 id="review-popup-title">Đánh giá đơn hàng {orderCode}</h2>
                <p>Chia sẻ trải nghiệm của bạn về đơn hàng này.</p>
                <div className="review-popup-rating">
                    <label htmlFor="review-rating">Mức đánh giá</label>
                    <output htmlFor="review-rating">{rating}/10</output>
                    <input
                        id="review-rating"
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={rating}
                        onChange={event => setRating(Number(event.target.value))}
                        aria-label="Đánh giá từ 1 đến 10"
                    />
                    <div className="review-popup-rating-scale" aria-hidden="true">
                        <span>1</span>
                        <span>10</span>
                    </div>
                </div>
                <label htmlFor="review-comment">Nhận xét</label>
                <textarea
                    id="review-comment"
                    rows={5}
                    placeholder="Chia sẻ cảm nhận của bạn..."
                />
                <div className="review-popup-actions">
                    <button type="button" className="review-popup-cancel" onClick={onClose}>
                        Đóng
                    </button>
                    <button type="button" className="review-popup-submit" onClick={onClose}>
                        Gửi đánh giá
                    </button>
                </div>
            </section>
        </div>
    );
}