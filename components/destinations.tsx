"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function Destinations() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const destinations = [
    {
      id: 1,
      name: "Hạ Long",
      description: "Vịnh Hạ Long - Di sản thế giới UNESCO với những hòn đảo đá vôi tuyệt đẹp",
      image: "/ha-long-bay-vietnam-limestone-islands.jpg",
      highlights: ["Tuyến du lịch biển", "Hang động", "Thuyền buồm"],
      details: {
        bestTime: "Tháng 10 - Tháng 4",
        duration: "2-3 ngày",
        activities: [
          "Tham quan vịnh Hạ Long bằng thuyền",
          "Khám phá hang động Sơn Đông, Thiên Cung",
          "Bơi lội tại các bãi biển đảo",
          "Ngắm hoàng hôn trên thuyền",
        ],
        cost: "Từ 1.5 - 3 triệu đồng/người",
        tips: "Nên đặt tour trước 1-2 tuần, mang theo kem chống nắng và áo khoác",
      },
    },
    {
      id: 2,
      name: "Sapa",
      description: "Thị trấn núi xinh đẹp với ruộng bậc thang và các dân tộc thiểu số",
      image: "/sapa-vietnam-rice-terraces-mountains.jpg",
      highlights: ["Ruộng bậc thang", "Trekking", "Văn hóa địa phương"],
      details: {
        bestTime: "Tháng 9 - Tháng 11",
        duration: "2-3 ngày",
        activities: [
          "Trekking qua ruộng bậc thang",
          "Gặp gỡ các dân tộc thiểu số (H'Mông, Dao)",
          "Ngắm bình minh trên đỉnh Fansipan",
          "Thăm chợ phiên cuối tuần",
        ],
        cost: "Từ 1 - 2.5 triệu đồng/người",
        tips: "Mang giày trekking tốt, áo ấm, và nước uống đủ",
      },
    },
    {
      id: 3,
      name: "Hội An",
      description: "Phố cổ Hội An - Thành phố cổ kính với kiến trúc truyền thống",
      image: "/hoi-an-ancient-town-vietnam-lanterns.jpg",
      highlights: ["Phố cổ", "Đèn lồng", "Ẩm thực địa phương"],
      details: {
        bestTime: "Tháng 10 - Tháng 12",
        duration: "2-3 ngày",
        activities: [
          "Dạo phố cổ Hội An vào buổi tối",
          "Thăm chùa Cầu, Nhà cổ",
          "Tham gia lớp nấu ăn Hội An",
          "Mua sắm đồ thủ công mỹ nghệ",
        ],
        cost: "Từ 1 - 2 triệu đồng/người",
        tips: "Mua vé tham quan phố cổ, thử các món ăn đặc sản như bánh mì, cơm gà",
      },
    },
    {
      id: 4,
      name: "Đà Nẵng",
      description: "Thành phố biển hiện đại với bãi biển đẹp và cảnh quan tuyệt vời",
      image: "/da-nang-beach-vietnam-modern-city.jpg",
      highlights: ["Bãi biển", "Núi Bà Nà", "Ẩm thực"],
      details: {
        bestTime: "Tháng 5 - Tháng 9",
        duration: "3-4 ngày",
        activities: [
          "Bơi lội tại bãi biển Mỹ Khê",
          "Cáp treo Bà Nà Hills",
          "Thăm Bàn Tay Vàng",
          "Ăn hải sản tươi sống",
        ],
        cost: "Từ 1.5 - 3 triệu đồng/người",
        tips: "Đà Nẵng có sân bay quốc tế, dễ di chuyển, thời tiết nóng ẩm",
      },
    },
    {
      id: 5,
      name: "Mekong Delta",
      description: "Đồng bằng sông Cửu Long - Vùng đất nước với nền văn hóa độc đáo",
      image: "/mekong-delta-vietnam-floating-markets.jpg",
      highlights: ["Chợ nổi", "Vườn trái cây", "Thuyền"],
      details: {
        bestTime: "Tháng 11 - Tháng 2",
        duration: "2-3 ngày",
        activities: [
          "Tham quan chợ nổi Cái Bè, Cần Thơ",
          "Khám phá vườn trái cây",
          "Thăm nhà sản xuất bánh tráng nướng",
          "Ngắm hoàng hôn trên sông",
        ],
        cost: "Từ 1 - 2 triệu đồng/người",
        tips: "Khởi hành sớm để tham quan chợ nổi, mang theo nón và kem chống nắng",
      },
    },
    {
      id: 6,
      name: "Phú Quốc",
      description: "Hòn đảo thiên đường với bãi biển trắng và nước biển xanh",
      image: "/phu-quoc-island-vietnam-white-sand-beach.jpg",
      highlights: ["Bãi biển", "Lặn biển", "Resort"],
      details: {
        bestTime: "Tháng 11 - Tháng 4",
        duration: "3-4 ngày",
        activities: [
          "Bơi lội tại bãi biển Sao, Khem",
          "Lặn biển khám phá san hô",
          "Thăm nhà tù Phú Quốc",
          "Thưởng thức hải sản tươi",
        ],
        cost: "Từ 2 - 4 triệu đồng/người",
        tips: "Có thể bay hoặc đi tàu từ Hà Tiên, đảo có nhiều resort cao cấp",
      },
    },
  ]

  return (
    <section id="destinations" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Những Địa Điểm Du Lịch Nổi Tiếng</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Khám phá những điểm đến tuyệt vời nhất Việt Nam với gợi ý được cá nhân hóa từ AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 border border-green-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dest.image || "/placeholder.svg"}
                  alt={dest.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{dest.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{dest.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {dest.highlights.map((highlight, idx) => (
                    <span key={idx} className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                      {highlight}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setExpandedId(expandedId === dest.id ? null : dest.id)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium flex items-center justify-between px-4"
                >
                  Tìm hiểu thêm
                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-300 ${expandedId === dest.id ? "rotate-180" : ""}`}
                  />
                </button>

                {expandedId === dest.id && (
                  <div className="mt-4 pt-4 border-t border-green-100 space-y-3 animate-in fade-in duration-300">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Thời gian tốt nhất:</p>
                      <p className="text-sm text-gray-600">{dest.details.bestTime}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Thời lượng:</p>
                      <p className="text-sm text-gray-600">{dest.details.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Hoạt động chính:</p>
                      <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                        {dest.details.activities.map((activity, idx) => (
                          <li key={idx}>{activity}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Chi phí:</p>
                      <p className="text-sm text-gray-600">{dest.details.cost}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Mẹo du lịch:</p>
                      <p className="text-sm text-gray-600">{dest.details.tips}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
