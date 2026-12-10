import "../css/MainPage.css"
import ListProducts from "../components/ListProducts.tsx"

export default function MainPage() {
    const beaches = [
        {
            id: 1,
            name: "Đông Nam Á",
            image: "https://cf.bstatic.com/xdata/images/xphoto/max800/717625541.jpg?k=64c9b7c953bacc18fcf193d0090f1983240e558a6a9c1375928d92a3da64a1c7&o=",
        },
        {
            id: 2,
            name: "ẤN Độ Dương",
            image: "https://cf.bstatic.com/xdata/images/xphoto/max800/717626426.jpg?k=445d17b965cc7094e9bedab51451343842a11041685256691ae9a4e26c562a2c&o=",
        },
        {
            id: 3,
            name: "Carribean",
            image: "https://cf.bstatic.com/xdata/images/xphoto/max800/717669035.jpg?k=5431f0f539916cf886440f68019b498b2b8526df7121abfda43635625b786329&o=",
        },
        {
            id: 4,
            name: "Trung Mỹ",
            image: "https://cf.bstatic.com/xdata/images/xphoto/max800/717670223.jpg?k=1df38ac6e2bbe0c5a5d0f07d981366323089a1b9e2a925c8ca60be3fef2a3a2c&o=",
        },
    ];
    return (<>
        <div className="container">
            <div className="main-page">
                <section className="section-trending">
                    <h1>Địa điểm nổi bật</h1>
                    <span>Lựa chọn nổi bật cho các du khách Việt Nam</span>
                    <div className="list-destinations top-grid grid">
                        <div className="destination-item">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrC3c3mvkj3M9-8jymkyhD1JQqx6Fu7_XjNDfrWCVLtQ&s=10" alt="Địa điểm 1" />
                            <h2>Thành phố HCM</h2>
                        </div>
                        <div className="destination-item">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJNoScahNK1xT7Q0vryAEctW2GwsTBTdeoo3hFOOV5GA&s=10" alt="Địa điểm 2" />
                            <h2>Hà Nội</h2>
                        </div>
                    </div>
                    <div className="list-destinations down-grid grid">
                        <div className="destination-item">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkDyzs2em5R__eSf1En0tWGTMBNdq13cHIUkv4htWhqg&s=10" alt="Địa điểm 3" />
                            <h2>Vũng Tàu</h2>
                        </div>
                        <div className="destination-item">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx1CrIHXSdHqM_6psmb8RY0ISKmqLTnbgLfjaOCFWtBw&s=10" alt="Địa điểm 4" />
                            <h2>Đà Nẵng</h2>
                        </div>
                        <div className="destination-item">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYIHXz-GL3bPe8n1FYe4psFEdbKK2aNo0tPtXG4wQK7Q&s=10" alt="Địa điểm 5" />
                            <h2>Đà Lạt</h2>
                        </div>
                    </div>
                </section>
                <section className="section-beaches">
                    <h1>Muốn kiếm 1 chuyến đi biển</h1>
                    <span>Lựa chọn nổi bật cho các du khách Việt Nam</span>
                    <div className="list-beaches grid">
                        {beaches.map((beach) => (
                            <div className="beach-item" key={beach.id}>
                                <img src={beach.image} alt={beach.name} />
                                <h2>{beach.name}</h2>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="section-tours-inland">
                    <h1>Tour trong nước</h1>
                    <ListProducts type="tour" start={1} end={5} tourType="domestic" sliding={true}/>
                </section>
                <section className="section-tours-foreign">
                    <h1>Tour nước ngoài</h1>
                    <ListProducts type="tour" start={0} end={4} tourType="international" sliding={true}/>
                </section>
                <section className="section-hotels">
                    <h1>Khách sạn nổi bật</h1>
                    <ListProducts type="hotel" start={1} end={5} tourType="domestic" sliding={true}/>
                </section>
            </div>
        </div>
    </>);
}