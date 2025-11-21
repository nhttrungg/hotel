import React from 'react';
import {
    Search, MapPin, Star, Check, ChevronRight, ArrowLeft, Map
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom'; // Import hook để chuyển trang

// Dữ liệu giả lập
const HOTELS = [
    {
        id: 1,
        name: "Grand Plaza Hanoi Hotel",
        stars: 5,
        location: "Trung Hòa Nhân Chính, Hà Nội",
        rating: 8.5,
        reviews: 3240,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        benefits: ["Miễn phí hủy phòng", "Không cần thanh toán ngay", "Bữa sáng miễn phí"],
        originalPrice: 3500000,
        discountPrice: 2150000,
        tag: "AgodaVIP",
        deal: "Giảm giá 35% hôm nay"
    },
    {
        id: 2,
        name: "Lotte Hotel Saigon",
        stars: 5,
        location: "Quận 1, TP. Hồ Chí Minh",
        rating: 9.2,
        reviews: 5120,
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
        benefits: ["Bể bơi vô cực", "Spa & Massage", "View sông Sài Gòn"],
        originalPrice: 5200000,
        discountPrice: 4800000,
        tag: "Top Choice",
        deal: null
    },
    {
        id: 3,
        name: "Da Nang Beach Resort",
        stars: 4,
        location: "Biển Mỹ Khê, Đà Nẵng",
        rating: 8.0,
        reviews: 1800,
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
        benefits: ["Phòng gia đình", "Đưa đón sân bay"],
        originalPrice: 1800000,
        discountPrice: 950000,
        tag: "Best Value",
        deal: "Siêu rẻ trong ngày"
    }
];

const formatCurrency = (amount) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

const Room = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-700 animate-fade-in">
            {/* Navbar Room (Màu trắng) */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-8">
                        {/* Logo - Click về trang chủ */}
                        <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center gap-1 cursor-pointer no-underline">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 flex items-center justify-center text-white font-bold text-sm">Ag</div>
                            <span className="tracking-tight">agoda</span>
                        </Link>

                        {/* Nút quay lại */}
                        <button onClick={() => navigate('/')} className="flex items-center gap-1 text-gray-500 hover:text-blue-600 text-sm font-medium">
                            <ArrowLeft size={16} /> Quay lại
                        </button>
                    </div>
                    <button className="px-6 py-2 bg-white text-blue-600 border border-blue-600 font-bold text-sm rounded-sm hover:bg-blue-50 transition">Đăng nhập</button>
                </div>
            </nav>

            {/* Search Bar thu gọn */}
            <div className="bg-blue-700 py-8 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="bg-white p-4 rounded-xl shadow-xl flex flex-col lg:flex-row gap-2">
                        <div className="flex-1 bg-gray-100 rounded px-4 py-2 flex items-center gap-3"><Search className="text-gray-400"/><input type="text" defaultValue="Đà Nẵng" className="bg-transparent font-bold w-full outline-none"/></div>
                        <button className="bg-blue-600 text-white font-bold px-8 py-3 rounded shadow hover:bg-blue-700 transition">TÌM KIẾM</button>
                    </div>
                </div>
            </div>

            {/* Nội dung chính */}
            <div className="container mx-auto px-4 py-8 max-w-7xl flex flex-col lg:flex-row gap-6">
                {/* Sidebar Trái: Map & Filter */}
                <aside className="hidden lg:block w-72 space-y-6">
                    <div className="bg-white p-2 rounded border border-gray-200 h-32 flex items-center justify-center relative cursor-pointer overflow-hidden">
                        <Map className="text-blue-500 mb-1" /> <span className="font-bold text-blue-600 relative z-10 ml-2">Xem bản đồ</span>
                        <div className="absolute inset-0 bg-blue-50 opacity-50"></div>
                    </div>
                    <div className="bg-white p-4 rounded border border-gray-200">
                        <h3 className="font-bold text-sm mb-3">Bộ lọc phổ biến</h3>
                        {['Miễn phí hủy phòng', 'Khách sạn 5 sao', 'Hồ bơi', 'Bao gồm bữa sáng'].map((f, i) => (
                            <div key={i} className="flex items-center gap-2 mb-2 text-sm text-gray-600 cursor-pointer hover:text-blue-600">
                                <div className="w-4 h-4 border rounded"></div> {f}
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Danh sách khách sạn */}
                <main className="flex-1 space-y-4">
                    {HOTELS.map((hotel) => (
                        <div key={hotel.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition flex flex-col sm:flex-row overflow-hidden group cursor-pointer">
                            {/* Ảnh */}
                            <div className="sm:w-72 relative">
                                <img src={hotel.image} className="w-full h-full object-cover" alt={hotel.name} />
                                {hotel.tag && <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">{hotel.tag}</span>}
                            </div>

                            {/* Thông tin */}
                            <div className="flex-1 p-4 flex flex-col justify-between">
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition">{hotel.name}</h3>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <div className="flex text-yellow-400">{[...Array(hotel.stars)].map((_,i)=><Star key={i} size={12} fill="currentColor"/>)}</div>
                                            <MapPin size={12} /> {hotel.location}
                                        </div>
                                    </div>
                                    <div className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-l-lg rounded-tr-lg font-bold shadow">{hotel.rating}</div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {hotel.benefits.map((b,i) => <span key={i} className="text-xs text-green-600 flex items-center gap-1"><Check size={12}/>{b}</span>)}
                                </div>

                                <div className="mt-4 flex justify-end items-end flex-col border-t pt-3 sm:border-0">
                                    {hotel.deal && <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded mb-1">{hotel.deal}</span>}
                                    <p className="text-xs text-gray-400 line-through">{formatCurrency(hotel.originalPrice)}</p>
                                    <h4 className="text-2xl font-bold text-gray-800">{formatCurrency(hotel.discountPrice)}</h4>
                                    <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded shadow transition flex items-center gap-1">Xem phòng <ChevronRight size={16}/></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
};

export default Room;