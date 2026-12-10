import "../../css/components/search/SearchBar.css"

interface SearchBarADayProps {
    onSearch: () => void;
}

export default function SearchBarADay({onSearch}: SearchBarADayProps) {
    return (<>
        <div className="search-box">
            <div className="search-filters-box">
                <div className="search-field">
                    <i className="fa-solid fa-map"></i>
                    <div className="input-field">
                        <label>Điểm đến</label>
                        <input type="text" placeholder="Bạn muốn đi đâu?"/>
                    </div>
                </div>
                <button className="search-button" type="button" onClick={onSearch}>Tìm kiếm</button>
            </div>
        </div>
    </>);
}