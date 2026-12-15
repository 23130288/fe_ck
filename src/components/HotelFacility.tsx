import "../css/components/HotelFacility.css";

interface HotelFacilityProps {
    title: string;
    items?: string[] | string;
    icon?: string;
}

export default function HotelFacility({title, items, icon = "fa-check"}: HotelFacilityProps) {
    if (!items || (Array.isArray(items) && items.length === 0)) {
        return null;
    }
    const list = Array.isArray(items) ? items : [items];
    return (<>
        <div className="facility-group flex vertical">
            <div className="facility-title flex horizontal">
                <i className={`fa-solid ${icon}`}></i>
                <h3>{title}</h3>
            </div>
            <div className="list-facilities flex vertical">
                {list.map((item) => (
                    <span><i className="fa-solid fa-check"></i> {item}</span>
                ))}
            </div>
        </div>
    </>);
}