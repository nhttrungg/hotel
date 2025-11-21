import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';
import {
    Search, MapPin, Calendar, User, Star, Filter, Heart,
    Check, ChevronDown, Map, ChevronRight, ArrowLeft, Globe
} from 'lucide-react';

// --- MOCK DATA ---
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
    },
    {
        id: 4,
        name: "Sapa Mountain View Lodge",
        stars: 3,
        location: "Thị xã Sapa, Lào Cai",
        rating: 7.8,
        reviews: 850,
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80",
        benefits: ["View núi Fansipan", "Cho thuê xe máy"],
        originalPrice: 800000,
        discountPrice: 650000,
        tag: null,
        deal: null
    }
];

const DESTINATIONS = [
    { name: "Đà Nẵng", count: "15,230 chỗ ở", img: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80" },
    { name: "Hồ Chí Minh", count: "22,400 chỗ ở", img: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=600&q=80" },
    { name: "Hà Nội", count: "18,100 chỗ ở", img: "https://images.unsplash.com/photo-1528125784785-66a45646588c?auto=format&fit=crop&w=600&q=80" },
    { name: "Đà Lạt", count: "8,320 chỗ ở", img: "https://images.unsplash.com/photo-1626714977340-59b25d746010?auto=format&fit=crop&w=600&q=80" },
];

const formatCurrency = (amount) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

// --- COMPONENT: HOME (Trang Chủ) ---
const Home = () => {
    const [destination, setDestination] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/rooms');
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800 animate-fade-in">
            {/* Navbar Home (Trong suốt) */}
            <nav className="absolute top-0 w-full z-50">
                <div className="container mx-auto px-4 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-8">
                        <div className="text-2xl font-bold text-white flex items-center gap-1 cursor-pointer drop-shadow-md">
                            <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold text-sm">Ag</div>
                            <span className="tracking-tight">agoda</span>
                        </div>
                        <div className="hidden md:flex gap-6 text-sm font-medium text-white drop-shadow">
                            <a href="#" className="hover:opacity-80">Máy bay + K.sạn</a>
                            <a href="#" className="hover:opacity-80 border-b-2 border-white pb-1">Chỗ ở</a>
                            <a href="#" className="hover:opacity-80">Chuyến bay</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="px-4 py-2 bg-white/10 text-white font-bold text-sm hover:bg-white/20 rounded border border-white/30 backdrop-blur-sm transition">Đăng nhập</button>
                        <button className="px-4 py-2 bg-white text-blue-600 font-bold text-sm rounded hover:bg-gray-100 transition shadow-lg">Tạo tài khoản</button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative h-[550px] bg-blue-900 flex items-center justify-center px-4">
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="bg" />

                <div className="relative z-10 w-full max-w-5xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">Khách sạn & Khu nghỉ dưỡng</h1>

                    <div className="bg-white p-2 rounded-xl shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-2">
                        <div className="lg:col-span-4 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <Search className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Nhập điểm đến (VD: Đà Nẵng)"
                                className="w-full bg-transparent outline-none font-bold text-gray-800"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                            />
                        </div>
                        <div className="lg:col-span-3 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <Calendar className="text-gray-400" />
                            <div><p className="text-xs text-gray-500">Ngày</p><p className="font-bold text-gray-800">21 thg 11 - 22 thg 11</p></div>
                        </div>
                        <div className="lg:col-span-3 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <User className="text-gray-400" />
                            <div><p className="text-xs text-gray-500">Khách</p><p className="font-bold text-gray-800">2 người lớn</p></div>
                        </div>
                        <button onClick={handleSearch} className="lg:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl rounded-lg transition">TÌM KIẾM</button>
                    </div>
                </div>
            </div>

            {/* Destinations */}
            <div className="container mx-auto px-4 py-16 max-w-6xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Điểm đến hàng đầu</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {DESTINATIONS.map((dest, index) => (
                        <div key={index} className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer h-64" onClick={() => navigate('/rooms')}>
                            <img src={dest.img} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700" alt={dest.name} />
                            <div className="absolute bottom-4 left-4 text-white drop-shadow-md">
                                <h3 className="text-xl font-bold">{dest.name}</h3>
                                <p className="text-sm opacity-90">{dest.count}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4"><Globe size={32} /></div>
                        <h3 className="font-bold text-lg">Quy mô toàn cầu</h3>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4"><MapPin size={32} /></div>
                        <h3 className="font-bold text-lg">Địa điểm đa dạng</h3>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4"><User size={32} /></div>
                        <h3 className="font-bold text-lg">Hỗ trợ 24/7</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- COMPONENT: ROOM (Danh Sách Phòng) ---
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

// --- MAIN APP COMPONENT ---
const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rooms" element={<Room />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;