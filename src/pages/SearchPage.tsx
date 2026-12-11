import "../css/SearchPage.css";

import {useState, useEffect} from "react";
import {useNavigate, useSearchParams} from "react-router";

import SearchBarTour from "../components/search/SearchBarTour.tsx";
import SearchBarFlight from "../components/search/SearchBarFlight.tsx";
import SearchBarHotel from "../components/search/SearchBarHotel.tsx";
import SearchBarAttractions from "../components/search/SearchBarAttractions.tsx";
import SearchBarADay from "../components/search/SearchBarADay.tsx";
import Filters from "../components/Filters.tsx";

import ListProducts from "../components/ListProducts.tsx";
import ListFlights from "../components/flight/ListFlight.tsx";

export default function SearchPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const type = searchParams.get("type") || "tour";
    const autoSearch = searchParams.get("autoSearch") === "true";
    const airport = searchParams.get("airport") || "";

    const [tripType, setTripType] = useState("round_trip");
    const [isSearched, setIsSearched] = useState(false);

    useEffect(() => {
        setIsSearched(autoSearch);
    }, [type, autoSearch, airport]);

    const listCountries = [
        {
            image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600",
            name: "Việt Nam"
        },
        {
            image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600",
            name: "Singapore"
        },
        {
            image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600",
            name: "Thái Lan"
        },
        {
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
            name: "Nhật Bản"
        },
    ]
    return (<>
        <div className="container">
            <div className="search-bar">
                {type === "tour" && (<SearchBarTour onSearch={() => setIsSearched(true)}/>)}
                {type === "flight" && (
                    <SearchBarFlight tripType={tripType} setTripType={setTripType}
                                     onSearch={() => setIsSearched(true)}/>
                )}
                {type === "hotel" && (<SearchBarHotel onSearch={() => setIsSearched(true)}/>)}
                {type === "attraction" && (<SearchBarAttractions onSearch={() => setIsSearched(true)}/>)}
                {type === "a-day-tour" && (<SearchBarADay onSearch={() => setIsSearched(true)}/>)}
            </div>
            {isSearched ? (<div className="split-box-search grid">
                <div className="filter-box">
                    <Filters type={type}/>
                    {type === "attraction" && (<Filters type="tour"/>)}
                    {type === "a-day-tour" && (<Filters type="tour"/>)}
                </div>
                <div className="search-main">
                    {type === "tour" && (<ListProducts type="tour" pagination={true}/>)}
                    {type === "flight" && (<ListFlights tripType={tripType} airport={airport}/>)}
                    {type === "hotel" && (<ListProducts type="hotel" pagination={true}/>)}
                    {type === "attraction" && (<ListProducts type="attraction" pagination={true}/>)}
                    {type === "a-day-tour" && (<ListProducts type="a-day-tour" pagination={true}/>)}
                </div>
            </div>) : (<div className="search-box-startup">
                {type === "tour" && (<>

                </>)}
                {type === "flight" && (<div className="section-flight not-searched">
                    <section className="section-explore-map">
                        <h1>Khám phá bản đồ</h1>
                        <div className="map" onClick={() => navigate("/map")} role="button">
                            <button><i className="fa-solid fa-globe"></i> Mở bản đồ</button>
                            <img
                                src="https://xx.bstatic.com/xdata/images/xphoto/1280x823/600923601.jpg?k=3f6f62dc288dbabe2fc78965a0294886e9f407a4fbaa26bb3fcdfd17fd1714c4&o="
                                alt=""/>
                        </div>
                    </section>
                    <section className="section-explore-country">
                        <h1>Khám phá theo nước</h1>
                        <span>Tìm kiếm những chuyến bay đang thịnh hành</span>
                        <div className="list-countries grid">
                            {listCountries.map((country: any) => (
                                <div className="country-card" onClick={() => navigate(`/map?country=${country.name}`)}>
                                    <img src={country.image} alt=""/>
                                    <span>{country.name}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>)}
                {type === "hotel" && (<>

                </>)}
                {type === "attraction" && (<>

                </>)}
                {type === "a-day-tour" && (<>

                </>)}
            </div>)}
        </div>
    </>);
}