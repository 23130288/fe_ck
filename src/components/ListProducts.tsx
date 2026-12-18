import ProductItem from "./ProductItem.tsx";
import Pagination from "./Pagination.tsx";

import "../css/components/ListProducts.css";
import {useState} from "react";
import {useSelector} from "react-redux";
import type {RootState} from "../store/store.ts";

interface ListProductsProps {
    type: string,
    start?: number,
    end?: number,
    tourType?: string,
    pagination?: boolean,
    sliding?: boolean,
    location?: string,
    country?: string
}

export default function ListProducts({
                                         type, start, end, tourType,
                                         pagination, sliding,
                                         location, country
                                     }: ListProductsProps) {
    const tours = useSelector((state: RootState) => state.products.tours);
    let products = useSelector((state: RootState) => {
        switch (type) {
            case "tour":
                return state.products.tours;
            case "flight":
                return state.products.flights;
            case "hotel":
                return state.products.hotels;
            case "attraction":
                return state.products.attractions;
            case "a-day-tour":
                return state.products.tours.filter((tour) => tour.duration === "1 ngày");
            default:
                return [];
        }
    });
    if (type === "tour" && tourType) {
        products = tours.filter(product => product.tour_type === tourType);
    }
    if ((type === "tour" || type === "hotel") && location) {
        products = tours.filter((product: any) => product.place.toLowerCase().includes(location.toLowerCase()));
    }
    if (type === "tour" && country) {
        products = tours.filter((product: any) => product.place.toLowerCase().includes(country.toLowerCase())
            || product.name.toLowerCase().includes(country.toLowerCase()));
    }

    // paging thingy
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;
    const totalPages = Math.ceil(products.length / itemsPerPage);
    if (start == null && end == null) {
        start = (currentPage - 1) * itemsPerPage;
        end = start + itemsPerPage;
    }

    const [startIndex, setStartIndex] = useState(0);
    const visibleItems = 4;
    const maxStart = Math.max(0, products.length - visibleItems);

    let displayedProducts;
    if (sliding)
        displayedProducts = products.slice(startIndex, startIndex + visibleItems);
    else
        displayedProducts = products.slice(start, end);

    return (<>
        <div className="list-products">
            {displayedProducts.map((product: any) => (
                <ProductItem key={`${type}-${product.id}`} product={product} type={type}/>
            ))}
            {products.length === 0 && (
                <p>Hiện chưa có sản phẩm nào.</p>
            )}
            {sliding && (
                <div className="left-right-buttons flex horizontal space-between">
                    <button className="go-left-btn" onClick={() => setStartIndex(prev => Math.max(0, prev - 1))}
                            disabled={startIndex === 0}><i className="fa-solid fa-chevron-left"></i></button>
                    <button className="go-right-btn" onClick={() => setStartIndex(prev => Math.min(maxStart, prev + 1))}
                            disabled={startIndex >= maxStart}><i className="fa-solid fa-chevron-right"></i></button>
                </div>
            )}
        </div>
        {pagination && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}/>
        )}
    </>);
}