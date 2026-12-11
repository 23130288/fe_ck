import {useNavigate, useSearchParams} from "react-router";
import {useState} from "react";
import {useSelector} from "react-redux";

import "../css/MapPage.css";

import ExploreMap from "../components/ExploreMap.tsx";
import type {RootState} from "../store/store.ts";

export default function MapPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const country = searchParams.get("country");

    const markers = useSelector((state: RootState) => state.markers.flightMarkers);
    const [airportSearch, setAirportSearch] = useState("");
    const [selectedAirport, setSelectedAirport] = useState("");

    const suggestions = airportSearch.trim() ? markers.filter(marker =>
        marker.name.toLowerCase().includes(airportSearch.toLowerCase()) ||
        marker.airport_code.toLowerCase().includes(airportSearch.toLowerCase()) ||
        marker.city.toLowerCase().includes(airportSearch.toLowerCase())) : [];
    return (<div className="map-page">
        <div className="map-sidebar">
            <div className="filter-group">
                <h1>Sân bay</h1>
                <input type="text" className="airport-search" placeholder="Nhập tên sân bay..." value={airportSearch}
                       onChange={(e) => setAirportSearch(e.target.value)}/>
                {suggestions.length > 0 && (
                    <div className="airport-suggestions flex vertical">
                        {suggestions.map(marker => (
                            <div key={marker.id} className="airport-suggestion flex vertical" onClick={() => {
                                setAirportSearch(marker.name);
                                setSelectedAirport(marker.id);
                            }}>
                                <span className="suggest-name">{marker.name}</span>
                                <span className="suggest-code-city">{marker.airport_code} - {marker.city}</span>
                            </div>
                        ))}
                    </div>
                )}
                {airportSearch.trim() !== "" && suggestions.length === 0 && (
                    <p className="no-suggestion">Không tìm thấy sân bay.</p>)}
            </div>
        </div>
        <div className="map-content">
            <button className="back-button" onClick={() => navigate(-1)}>Quay lại</button>
            <ExploreMap country={country || undefined} selectedAirport={selectedAirport}/>
        </div>
    </div>);
}