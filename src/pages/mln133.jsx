import React, { useState } from 'react';
import { Book, Users, Award, Sparkles, Shield, Scale } from 'lucide-react';

const MLN133Website = () => {
    const [activeSection, setActiveSection] = useState('intro');

    const sections = [
        { id: 'intro', label: 'Giới Thiệu', icon: Book },
        { id: 'model', label: 'Mô Hình 3D', icon: Award },
        { id: 'content', label: 'Nội Dung', icon: Users },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-red-100">
            {/* Header */}
            <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
                <div className="container mx-auto px-6 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">MLN133</h1>
                            <p className="text-red-100 text-lg">Nhà Nước Xã Hội Chủ Nghĩa</p>
                        </div>
                        <div className="hidden md:block">
                            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                                <p className="text-sm">Sản phẩm sáng tạo</p>
                                <p className="font-semibold">Đề tài chuyên sâu</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <nav className="bg-white shadow-md sticky top-0 z-40">
                <div className="container mx-auto px-6">
                    <div className="flex justify-center space-x-1">
                        {sections.map((section) => {
                            const Icon = section.icon;
                            const isActive = activeSection === section.id;
                            return (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={`flex items-center space-x-2 px-6 py-4 transition-all ${isActive ? 'bg-red-600 text-white' : 'text-gray-700 hover:bg-red-50'
                                        }`}
                                >
                                    <Icon size={20} />
                                    <span className="font-medium">{section.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="container mx-auto px-6 py-12">
                {/* Intro Section */}
                {activeSection === 'intro' && (
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="bg-red-600 text-white p-3 rounded-lg">
                                    <Book size={28} />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-800">Giới Thiệu Đề Tài</h2>
                            </div>

                            <div className="prose prose-lg max-w-none">
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Đề tài <strong>“Nhà nước xã hội chủ nghĩa”</strong> tập trung làm rõ sự ra đời,
                                    bản chất, chức năng và mối quan hệ giữa <strong>dân chủ XHCN</strong> với{' '}
                                    <strong>nhà nước XHCN</strong>.
                                </p>

                                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-6">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Mục Tiêu Trình Bày</h3>
                                    <ul className="space-y-2 text-gray-700">
                                        <li>Nắm bối cảnh lịch sử dẫn tới sự ra đời của nhà nước XHCN</li>
                                        <li>Hiểu bản chất chính trị – kinh tế – văn hóa xã hội của nhà nước XHCN</li>
                                        <li>Phân loại chức năng theo phạm vi, lĩnh vực và tính chất quyền lực</li>
                                        <li>Làm rõ mối quan hệ dân chủ XHCN ↔ nhà nước XHCN trong thực tiễn</li>
                                    </ul>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 mt-8">
                                    <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl">
                                        <h4 className="font-semibold text-lg text-red-800 mb-3 flex items-center gap-2">
                                            <Sparkles size={18} /> Trọng tâm
                                        </h4>
                                        <p className="text-gray-700">
                                            Nhấn mạnh nhà nước XHCN là kết quả của cách mạng do giai cấp vô sản và nhân dân lao động
                                            tiến hành, dưới sự lãnh đạo chính trị của Đảng Cộng sản.
                                        </p>
                                    </div>
                                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl">
                                        <h4 className="font-semibold text-lg text-yellow-800 mb-3 flex items-center gap-2">
                                            <Scale size={18} /> Ý nghĩa
                                        </h4>
                                        <p className="text-gray-700">
                                            Dân chủ là mục tiêu, nhà nước là phương tiện – giúp quyền làm chủ của nhân dân
                                            được thể chế hóa và bảo đảm thực thi.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 3D Model Section */}
                {activeSection === 'model' && (
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-red-600 to-red-700 p-8">
                                <div className="flex items-center space-x-3 text-white">
                                    <Award size={32} />
                                    <h2 className="text-3xl font-bold">Mô Hình 3D Minh Họa</h2>
                                </div>
                                <p className="text-red-100 mt-2">Khám phá mô hình 3D tương tác (Sketchfab)</p>
                            </div>

                            <div className="p-8">
                                <div
                                    className="bg-gray-100 rounded-xl overflow-hidden flex flex-col items-center justify-center"
                                    style={{ minHeight: '600px' }}
                                >
                                    <iframe
                                        width="100%"
                                        height="600"
                                        src="https://sketchfab.com/playlists/embed?collection=fe3feb6944784b9c9ece5e8cbc20c2fb&autostart=0&ui_related=0"
                                        title="MLN133"
                                        frameBorder="0"
                                        allowFullScreen
                                        allow="autoplay; fullscreen; xr-spatial-tracking"
                                        className="w-full"
                                    />
                                    <p className="text-center text-sm text-gray-600 mt-4">
                                        <a
                                            href="https://sketchfab.com/Lovetohka3110/collections/mln133-fe3feb6944784b9c9ece5e8cbc20c2fb"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold text-blue-600 hover:underline"
                                        >
                                            MLN133
                                        </a>{' '}
                                        by{' '}
                                        <a
                                            href="https://sketchfab.com/Lovetohka3110"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold text-blue-600 hover:underline"
                                        >
                                            Lovetohka3110
                                        </a>{' '}
                                        on{' '}
                                        <a
                                            href="https://sketchfab.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-bold text-blue-600 hover:underline"
                                        >
                                            Sketchfab
                                        </a>
                                    </p>
                                </div>

                                <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4">
                                    <p className="text-sm text-gray-700">
                                        <strong>Hướng dẫn:</strong> Bạn có thể xoay, phóng to/thu nhỏ mô hình bằng chuột.
                                        Nhấn vào mô hình để tương tác chi tiết.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Content Section */}
                {activeSection === 'content' && (
                    <div className="max-w-5xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                            <div className="flex items-center space-x-3 mb-8">
                                <div className="bg-red-600 text-white p-3 rounded-lg">
                                    <Users size={28} />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-800">Nội Dung Chi Tiết</h2>
                            </div>

                            <div className="space-y-8">
                                {/* 1. Sự ra đời */}
                                <div className="border-l-4 border-red-500 pl-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">1. Sự Ra Đời Của Nhà Nước XHCN</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        Nhà nước XHCN không tự nhiên xuất hiện mà là kết quả của cuộc cách mạng do giai cấp vô sản
                                        và nhân dân lao động tiến hành dưới sự lãnh đạo của Đảng Cộng sản.
                                    </p>
                                    <div className="bg-red-50 p-5 rounded-lg border border-red-100">
                                        <ul className="space-y-2 text-gray-700">
                                            <li>
                                                <strong>Mâu thuẫn cơ bản:</strong> quan hệ sản xuất tư bản tư nhân ↔ lực lượng sản xuất mang
                                                tính xã hội hóa cao.
                                            </li>
                                            <li>
                                                <strong>Hệ quả:</strong> đấu tranh giai cấp, bùng nổ cách mạng → tiền đề hình thành kiểu nhà nước mới.
                                            </li>
                                            <li>
                                                <strong>Dấu mốc:</strong> Nhà nước Xôviết ra đời năm 1917 – nhà nước XHCN đầu tiên trên thế giới.
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* 2. Bản chất */}
                                <div className="border-l-4 border-yellow-500 pl-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">2. Bản Chất Của Nhà Nước XHCN</h3>
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div className="bg-gradient-to-br from-red-50 to-white p-5 rounded-lg border border-red-100">
                                            <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
                                                <Shield size={18} /> Chính trị
                                            </h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                Mang bản chất giai cấp công nhân, là công cụ thực hiện quyền lực và lợi ích của nhân dân
                                                lao động; thể hiện sự thống trị của đa số đối với thiểu số bóc lột.
                                            </p>
                                        </div>
                                        <div className="bg-gradient-to-br from-yellow-50 to-white p-5 rounded-lg border border-yellow-100">
                                            <h4 className="font-semibold text-yellow-700 mb-2">Kinh tế</h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                Dựa trên sở hữu xã hội về tư liệu sản xuất chủ yếu; tổ chức sản xuất vì lợi ích chung,
                                                giảm bất công và phân hóa giàu nghèo.
                                            </p>
                                        </div>
                                        <div className="bg-gradient-to-br from-green-50 to-white p-5 rounded-lg border border-green-100">
                                            <h4 className="font-semibold text-green-700 mb-2">Văn hóa – xã hội</h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                Xây dựng trên nền tảng CN Mác – Lênin và giá trị văn hóa tiến bộ; phát triển con người
                                                toàn diện, nâng cao dân trí, củng cố đoàn kết và lối sống nhân văn.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Chức năng */}
                                <div className="border-l-4 border-green-500 pl-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">3. Chức Năng Của Nhà Nước XHCN</h3>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="bg-white p-5 rounded-lg border border-gray-200">
                                            <h4 className="font-semibold text-gray-800 mb-3">Theo phạm vi tác động</h4>
                                            <ul className="space-y-2 text-gray-700 text-sm">
                                                <li>
                                                    <strong>Đối nội:</strong> quản lý, tổ chức đời sống chính trị, kinh tế, văn hóa, xã hội trong nước.
                                                </li>
                                                <li>
                                                    <strong>Đối ngoại:</strong> bảo vệ chủ quyền quốc gia, hợp tác quốc tế, giữ gìn hòa bình và phát triển.
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="bg-white p-5 rounded-lg border border-gray-200">
                                            <h4 className="font-semibold text-gray-800 mb-3">Theo lĩnh vực tác động</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {['Chính trị', 'Kinh tế', 'Văn hóa', 'Xã hội'].map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                                                Nhằm đảm bảo sự phát triển toàn diện và ổn định của đất nước.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-5 rounded-lg">
                                        <h4 className="font-semibold text-green-800 mb-2">Theo tính chất quyền lực</h4>
                                        <ul className="space-y-2 text-gray-700 text-sm">
                                            <li>
                                                <strong>Chức năng giai cấp:</strong> trấn áp lực lượng chống phá, bảo vệ thành quả cách mạng.
                                            </li>
                                            <li>
                                                <strong>Chức năng xã hội:</strong> tổ chức, xây dựng và phát triển đất nước.
                                            </li>
                                        </ul>
                                        <p className="text-gray-700 text-sm mt-3">
                                            <strong>Nhấn mạnh:</strong> chức năng tổ chức xây dựng kinh tế là quan trọng nhất – vì kinh tế phát
                                            triển giúp nâng cao đời sống nhân dân và tạo nền tảng thực hiện các mục tiêu xã hội khác.
                                        </p>
                                    </div>
                                </div>

                                {/* 4. Mối quan hệ dân chủ - nhà nước */}
                                <div className="border-l-4 border-blue-500 pl-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                        4. Quan Hệ Giữa Dân Chủ XHCN Và Nhà Nước XHCN
                                    </h3>

                                    <div className="bg-blue-50 p-6 rounded-xl">
                                        <ul className="space-y-3 text-gray-700">
                                            <li>
                                                <strong>Dân chủ XHCN là cơ sở/nền tảng</strong> cho việc xây dựng và hoạt động của Nhà nước;
                                                tạo điều kiện để nhân dân tham gia quản lý nhà nước và xã hội.
                                            </li>
                                            <li>
                                                <strong>Nhà nước XHCN là công cụ thực hiện quyền làm chủ</strong>: thể chế hóa ý chí, nguyện vọng
                                                của nhân dân thành pháp luật; tổ chức thực hiện và bảo vệ quyền lợi chính đáng.
                                            </li>
                                            <li>
                                                <strong>Kết luận logic:</strong> dân chủ là mục tiêu, nhà nước là phương tiện để dân chủ được thực hiện
                                                trên thực tế.
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Kết luận */}
                                <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 rounded-xl">
                                    <h3 className="text-2xl font-bold mb-4">Kết Luận</h3>
                                    <p className="leading-relaxed">
                                        Hiểu đúng sự ra đời – bản chất – chức năng của Nhà nước XHCN và mối quan hệ với dân chủ XHCN
                                        giúp củng cố nhận thức về xây dựng và hoàn thiện nhà nước pháp quyền XHCN trong giai đoạn mới.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white mt-20">
                <div className="container mx-auto px-6 py-8">
                    <div className="text-center">
                        <p className="text-gray-400">MLN133 - Những Vấn Đề Cơ Bản Về Chủ Nghĩa Mác-Lênin</p>
                        <p className="text-gray-500 text-sm mt-2">Sản phẩm học tập và nghiên cứu</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MLN133Website;
