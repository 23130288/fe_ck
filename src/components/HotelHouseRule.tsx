import "../css/components/HotelHouseRule.css";

interface HotelHouseRuleProps {
    title: string,
    description: string,
    icon?: string,
    noBottomBorder?: boolean
}

export default function HotelHouseRule({
                                           title, description, icon = "fa-circle-info", noBottomBorder
                                       }: HotelHouseRuleProps) {
    return (
        <div className={`house-rule grid ${noBottomBorder ? "no-bottom-border" : ""}`}>
            <div className="house-rule-title flex horizontal">
                <i className={`fa-solid ${icon}`}></i>
                <h3>{title}</h3>
            </div>
            <span>{description}</span>
        </div>
    );
}