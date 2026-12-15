import {MapContainer, TileLayer, Marker, Popup} from "react-leaflet";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router";

import "leaflet/dist/leaflet.css";
import "../css/components/ExploreMap.css";

import type {RootState} from "../store/store.ts";

interface ExploreMapProps {
    country?: string,
    selectedAirport?: string,
    locations?: { position: [number, number] }[],
    mini?: boolean,
    mini2?: boolean
}

export default function ExploreMap({country, selectedAirport, locations, mini, mini2}: ExploreMapProps) {
    const navigate = useNavigate();
    const markers = useSelector((state: RootState) => state.markers.flightMarkers);
    const filteredMarkers = markers.filter(marker => {
        const matchCountry = !country || marker.country.toLowerCase() === country.toLowerCase();
        const matchAirport = !selectedAirport || marker.id === selectedAirport;
        return matchCountry && matchAirport;
    });

    return (
        <div className="explore-map">
            <MapContainer center={locations?.[0]?.position ?? [14.0583, 108.2772]} zoom={mini ? 13 : 6}
                          className={`leaflet-map ${mini ? "mini-map" : ""} ${mini2 ? "mini-map2" : ""}`}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
                {locations && locations.length > 0 ? (
                    locations.map((location, index) => (
                        <Marker key={index} position={location.position}>
                            <Popup>Vị trí tour</Popup>
                        </Marker>
                    ))
                ) : (
                    filteredMarkers.map((marker) => (
                        <Marker key={marker.id} position={marker.position} eventHandlers={{
                            click: () => {
                                navigate(`/search?type=flight&autoSearch=true&airport=${marker.id}`);
                            }
                        }}>
                            <Popup>
                                <h3>{marker.name}</h3>
                                <p>{marker.airport_code}</p>
                                <p>{marker.city}, {marker.country}</p>
                            </Popup>
                        </Marker>
                    ))
                )}
            </MapContainer>
        </div>
    );
}
