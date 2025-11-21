import React, { useState } from 'react';
import { Search, Calendar, User, MapPin, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Import hook để chuyển trang

const Home = () => {
    const [destination, setDestination] = useState("");
    const navigate = useNavigate(); // Khởi tạo hook điều hướng

    const handleSearch = (e) => {
        e.preventDefault();
        // Chuyển hướng sang trang danh sách phòng
        navigate('/rooms');
    };

    const DESTINATIONS = [
        { name: "Đà Nẵng", count: "15,230 chỗ ở", img: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80" },
        { name: "Hồ Chí Minh", count: "22,400 chỗ ở", img: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=600&q=80" },
        { name: "Hà Nội", count: "18,100 chỗ ở", img: "https://images.unsplash.com/photo-1528125784785-66a45646588c?auto=format&fit=crop&w=600&q=80" },
        { name: "Đà Lạt", count: "8,320 chỗ ở", img: "https://images.unsplash.com/photo-1626714977340-59b25d746010?auto=format&fit=crop&w=600&q=80" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800 animate-fade-in">
            {/* Navbar Home (Trong suốt) */}
            <nav className="absolute top-0 w-full z-50">
                <div className="container mx-auto px-4 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-8">
                        {/* Logo Agoda */}
                        <div className="text-2xl font-bold text-white flex items-center gap-1 cursor-pointer drop-shadow-md">
                            <div className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold text-sm">Ag</div>
                            <span className="tracking-tight">agoda</span>
                        </div>
                        {/* Menu Links */}
                        <div className="hidden md:flex gap-6 text-sm font-medium text-white drop-shadow">
                            <a href="#" className="hover:opacity-80">Máy bay + K.sạn</a>
                            <a href="#" className="hover:opacity-80 border-b-2 border-white pb-1">Chỗ ở</a>
                            <a href="#" className="hover:opacity-80">Chuyến bay</a>
                        </div>
                    </div>
                    {/* Auth Buttons */}
                    <div className="flex items-center gap-4">
                        <button className="hidden md:block px-4 py-2 bg-white/10 text-white font-bold text-sm hover:bg-white/20 rounded border border-white/30 backdrop-blur-sm transition">Đăng nhập</button>
                        <button className="px-4 py-2 bg-white text-blue-600 font-bold text-sm rounded hover:bg-gray-100 transition shadow-lg">Tạo tài khoản</button>
                    </div>
                </div>
            </nav>

            {/* Hero Section (Banner lớn) */}
            <div className="relative h-[550px] bg-blue-900 flex items-center justify-center px-4">
                {/* Ảnh nền */}
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="bg" />

                {/* Nội dung chính */}
                <div className="relative z-10 w-full max-w-5xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">Khách sạn & Khu nghỉ dưỡng</h1>

                    {/* Thanh tìm kiếm */}
                    <div className="bg-white p-2 rounded-xl shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-2">
                        {/* Ô nhập địa điểm */}
                        <div className="lg:col-span-4 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <Search className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Nhập điểm đến (VD: Đà Nẵng)"
                                className="w-full bg-transparent outline-none font-bold text-gray-800 placeholder-gray-400"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                            />
                        </div>
                        {/* Ô chọn ngày */}
                        <div className="lg:col-span-3 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <Calendar className="text-gray-400" />
                            <div><p className="text-xs text-gray-500">Ngày</p><p className="font-bold text-gray-800">21 thg 11 - 22 thg 11</p></div>
                        </div>
                        {/* Ô chọn khách */}
                        <div className="lg:col-span-3 bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-3 hover:bg-white border border-transparent hover:border-blue-500 transition">
                            <User className="text-gray-400" />
                            <div><p className="text-xs text-gray-500">Khách</p><p className="font-bold text-gray-800">2 người lớn</p></div>
                        </div>
                        {/* Nút Tìm kiếm */}
                        <button onClick={handleSearch} className="lg:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl rounded-lg transition">TÌM KIẾM</button>
                    </div>
                </div>
            </div>

            {/* Destinations (Điểm đến nổi bật) */}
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

                {/* Why Choose Us */}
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

export default Home;