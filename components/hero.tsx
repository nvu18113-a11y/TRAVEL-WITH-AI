export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-green-50 to-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              ✨ Khám phá Việt Nam với AI
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Lên kế hoạch du lịch hoàn hảo với <span className="text-green-600">TravelWithAI</span>
            </h1>
            <p className="text-lg text-gray-600">
              Trợ lý du lịch thông minh giúp bạn khám phá những địa điểm tuyệt vời nhất Việt Nam. Nhận gợi ý cá nhân
              hóa, lên lịch trình và đặt chỗ - tất cả trong một nơi.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition font-medium">
                Bắt đầu ngay
              </button>
              <button className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg hover:bg-green-50 transition font-medium">
                Tìm hiểu thêm
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full">
            <img
              src="/beautiful-vietnam-landscape-with-mountains-and-wat.jpg"
              alt="Vietnam landscape"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg max-w-xs">
              <p className="text-sm font-semibold text-gray-900">Được tin tưởng bởi 10,000+ du khách</p>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
