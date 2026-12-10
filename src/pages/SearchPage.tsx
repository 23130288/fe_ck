import "../css/SearchPage.css";

import {useState, useEffect} from "react";
import {useSearchParams} from "react-router-dom";

import SearchBarTour from "../components/search/SearchBarTour.tsx";
import SearchBarFlight from "../components/search/SearchBarFlight.tsx";
import SearchBarHotel from "../components/search/SearchBarHotel.tsx";
import SearchBarAttractions from "../components/search/SearchBarAttractions.tsx";
import SearchBarADay from "../components/search/SearchBarADay.tsx";
import Filters from "../components/Filters.tsx";

import ListProducts from "../components/ListProducts.tsx";
import ListFlights from "../components/flight/ListFlight.tsx";

export default function SearchPage() {
    const [searchParams] = useSearchParams();
    const type = searchParams.get("type") || "tour";

    const [tripType, setTripType] = useState("round_trip");
    const [isSearched, setIsSearched] = useState(false);

    useEffect(() => {setIsSearched(false);}, [type]);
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
                    {type === "flight" && (<ListFlights tripType={tripType}/>)}
                    {type === "hotel" && (<ListProducts type="hotel" pagination={true}/>)}
                    {type === "attraction" && (<ListProducts type="attraction" pagination={true}/>)}
                    {type === "a-day-tour" && (<ListProducts type="a-day-tour" pagination={true}/>)}
                </div>
            </div>) : (<div className="search-box-startup">
                {type === "tour" && (<>

                </>)}
                {type === "flight" && (<>
                    <section className="section-explore-map">
                        <h1>Khám phá</h1>
                        <div className="map"></div>
                    </section>
                    <section className="section-explore-country">
                        <h1>Khám phá theo nước</h1>
                        <span>Tìm kiếm những chuyến bay đang thịnh hành</span>
                        <div className="list-countries">

                        </div>
                    </section>
                    <section className="section-popular-flights">
                        <h1>Chuyến bay nổi</h1>
                        <span>Tìm các chuyến bay trong và ngoài nước</span>
                        <div className="flight-types">
                            <button className="international-flight">Quốc tế</button>
                            <button className="domestic-flight">Trong nước</button>
                        </div>
                        <div className="list-flights">

                        </div>
                    </section>
                </>)}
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