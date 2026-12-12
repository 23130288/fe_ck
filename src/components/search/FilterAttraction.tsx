import {useState} from "react";
import {useSelector} from "react-redux";

import "../../css/components/search/Filter.css";
import type {RootState} from "../../store/store.ts";
import InputRange from "../InputRange.tsx";

interface AttractionFilterState {
    maxPrice: number | null;
    places: string[];
    attractionTypes: string[];
    services: string[];
}

const destinations = [
    {label: "Hà Nội", aliases: ["ha noi"]},
    {label: "TP. Hồ Chí Minh", aliases: ["ho chi minh", "hcm", "sai gon"]},
    {label: "Đà Nẵng", aliases: ["da nang"]},
    {label: "Đà Lạt", aliases: ["da lat", "lam dong"]},
    {label: "Nha Trang", aliases: ["nha trang", "khanh hoa"]},
    {label: "Phú Quốc", aliases: ["phu quoc", "kien giang"]},
    {label: "Hội An", aliases: ["hoi an", "quang nam"]},
    {label: "Huế", aliases: ["hue", "thua thien hue"]},
    {label: "Hạ Long", aliases: ["ha long", "quang ninh"]},
    {label: "Ninh Bình", aliases: ["ninh binh"]}
];

const normalizeDestination = (value: string) => value
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

function getAttractionDestination(place: string): string {
    const normalizedPlace = normalizeDestination(place);
    const destination = destinations.find(({label, aliases}) =>
        [label, ...aliases].some(alias => normalizedPlace.includes(normalizeDestination(alias)))
    );
    return destination?.label ?? "Khác";
}

const serviceOptions = [
    {value: "free_cancellation", label: "Miễn phí hủy"},
    {value: "instant_confirmation", label: "Xác nhận tức thì"},
    {value: "mobile_ticket", label: "Vé điện tử"}
];

const attractionTypeLabels: Record<string, string> = {
    amusement_park: "Công viên giải trí",
    aquarium: "Thủy cung",
    cultural: "Điểm tham quan văn hóa",
    cultural_site: "Điểm tham quan văn hóa",
    experience: "Trải nghiệm",
    guided_tour: "Tham quan có hướng dẫn",
    historical_site: "Di tích lịch sử",
    landmark: "Danh lam thắng cảnh",
    museum: "Bảo tàng",
    nature: "Điểm tham quan thiên nhiên",
    religious_site: "Điểm tham quan tâm linh",
    scenic_spot: "Danh lam thắng cảnh",
    show: "Chương trình biểu diễn",
    theme_park: "Công viên chủ đề",
    water_park: "Công viên nước",
    water_activity: "Hoạt động dưới nước",
    zoo: "Sở thú"
};

const getAttractionTypeLabel = (type: string): string => {
    const key = type.trim().toLocaleLowerCase("vi").replace(/[\s-]+/g, "_");
    const readableType = type
        .trim()
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ");
    return attractionTypeLabels[key]
        ?? readableType.charAt(0).toLocaleUpperCase("vi") + readableType.slice(1);
};

export default function FilterAttraction() {
    const attractions = useSelector((state: RootState) => state.products.attractions);
    const priceLimit = Math.max(1, ...attractions.map(item => item.price));
    const [attractionFilters, setAttractionFilters] = useState<AttractionFilterState>({
        maxPrice: null,
        places: [],
        attractionTypes: [],
        services: []
    });

    const placeGroups = new Map<string, string[]>();
    attractions.forEach(item => {
        const destination = getAttractionDestination(item.place);
        const matchingPlaces = placeGroups.get(destination) ?? [];
        if (!matchingPlaces.includes(item.place)) {
            matchingPlaces.push(item.place);
        }
        placeGroups.set(destination, matchingPlaces);
    });

    const places = [...placeGroups.keys()].sort((left, right) => left.localeCompare(right, "vi"));
    const attractionTypes = [...new Set(attractions.map(item => item.attraction_type).filter(Boolean))]
        .map(value => ({value, label: getAttractionTypeLabel(value)}))
        .sort((left, right) => left.label.localeCompare(right.label, "vi"));

    const handleCheckboxChange = (
        field: "places" | "attractionTypes" | "services",
        value: string
    ) => {
        const currentValues = attractionFilters[field];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];
        setAttractionFilters({...attractionFilters, [field]: newValues});
    };

    return (
        <div className="filter-attraction filter-tour flex vertical">
            <div className="filter-group">
                <h1>Giá vé tối đa</h1>
                <InputRange
                    start={0}
                    end={priceLimit}
                    valueUnit="VNĐ"
                    isPrice
                    value={attractionFilters.maxPrice ?? priceLimit}
                    onChange={value => {
                        setAttractionFilters(prev => ({
                            ...prev,
                            maxPrice: value >= priceLimit ? null : value
                        }));
                    }}
                />
            </div>
            {places.length > 0 && (
                <div className="filter-group flex vertical">
                    <h1>Điểm đến</h1>
                    {places.map(place => {
                        const isSelected = attractionFilters.places.includes(place);
                        return (
                            <label key={place}>
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleCheckboxChange("places", place)}
                                />
                                <span>{place}</span>
                            </label>
                        );
                    })}
                </div>
            )}
            {attractionTypes.length > 0 && (
                <div className="filter-group flex vertical">
                    <h1>Loại hình tham quan</h1>
                    {attractionTypes.map(({value, label}) => (
                        <label key={value}>
                            <input
                                type="checkbox"
                                checked={attractionFilters.attractionTypes.includes(value)}
                                onChange={() => handleCheckboxChange("attractionTypes", value)}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </div>
            )}
            <div className="filter-group flex vertical">
                <h1>Dịch vụ &amp; vé</h1>
                {serviceOptions.map(({value, label}) => (
                    <label key={value}>
                        <input
                            type="checkbox"
                            checked={attractionFilters.services.includes(value)}
                            onChange={() => handleCheckboxChange("services", value)}
                        />
                        <span>{label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}
