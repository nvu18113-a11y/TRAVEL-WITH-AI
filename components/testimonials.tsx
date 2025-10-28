export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Nguyễn Thị Hương",
      role: "Du khách từ TP.HCM",
      content:
        "TravelWithAI đã giúp tôi lên kế hoạch chuyến đi hoàn hảo đến Hạ Long. Chatbot rất thông minh và hữu ích!",
      rating: 5,
      image: "/vietnamese-woman-smiling-portrait.jpg",
    },
    {
      id: 2,
      name: "Trần Văn Minh",
      role: "Du khách từ Hà Nội",
      content: "Ứng dụng này thực sự tuyệt vời. Tôi đã tiết kiệm rất nhiều thời gian và tiền bạc nhờ các gợi ý của AI.",
      rating: 5,
      image: "/vietnamese-man-smiling-portrait.jpg",
    },
    {
      id: 3,
      name: "Lê Thị Thanh",
      role: "Du khách từ Đà Nẵng",
      content: "Chuyến đi của tôi đến Sapa thật tuyệt vời nhờ các lời khuyên từ TravelWithAI. Tôi sẽ sử dụng lại!",
      rating: 5,
      image: "/vietnamese-woman-happy-portrait.jpg",
    },
    {
      id: 4,
      name: "Phạm Quốc Huy",
      role: "Du khách từ Cần Thơ",
      content: "Dịch vụ khách hàng tuyệt vời và chatbot AI rất hữu ích. Tôi rất hài lòng với trải nghiệm của mình.",
      rating: 5,
      image: "/vietnamese-man-happy-portrait.jpg",
    },
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Những Đánh Giá Từ Khách Hàng</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hàng nghìn du khách đã tin tưởng TravelWithAI để lên kế hoạch chuyến đi của họ
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-lg border border-green-100">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                  <p className="text-gray-600 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
