import Header from "@/components/header"
import Hero from "@/components/hero"
import Destinations from "@/components/destinations"
import Testimonials from "@/components/testimonials"
import ChatbotWidget from "@/components/chatbot-widget"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Destinations />
      <Testimonials />
      <ChatbotWidget />
      <Footer />
    </main>
  )
}
