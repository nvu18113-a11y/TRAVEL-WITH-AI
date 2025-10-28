"use client"

import { useEffect } from "react"

export default function ChatbotWidget() {
  useEffect(() => {
    // Load Botpress webchat script
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/28/10/20251028103331-H4TBRBCV.json"
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup if needed
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cần Giúp Đỡ?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hãy trò chuyện với trợ lý AI của chúng tôi để nhận gợi ý du lịch cá nhân hóa
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 md:p-12 border-2 border-green-200">
          <div className="text-center">
            <div className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium mb-4">
              💬 Chatbot AI Sẵn Sàng Hỗ Trợ
            </div>
            <p className="text-gray-700 mb-6">Nhấp vào biểu tượng chat ở góc dưới bên phải để bắt đầu trò chuyện</p>
            <div className="bg-white rounded-xl p-8 inline-block shadow-lg">
              <p className="text-gray-600 font-medium">Hỏi tôi về:</p>
              <ul className="mt-4 space-y-2 text-left">
                <li className="text-gray-700">✓ Gợi ý địa điểm du lịch</li>
                <li className="text-gray-700">✓ Lên kế hoạch chuyến đi</li>
                <li className="text-gray-700">✓ Thông tin về giá cả và đặt phòng</li>
                <li className="text-gray-700">✓ Mẹo du lịch và an toàn</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
