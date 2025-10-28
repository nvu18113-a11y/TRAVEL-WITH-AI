export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <span className="font-bold text-lg">TravelWithAI</span>
            </div>
            <p className="text-gray-400 text-sm">Trợ lý du lịch thông minh cho những chuyến đi tuyệt vời</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Công Ty</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Sự nghiệp
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Hỗ Trợ</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Trung tâm trợ giúp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Pháp Lý</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Điều khoản dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition">
                  Chính sách cookie
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 TravelWithAI. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
