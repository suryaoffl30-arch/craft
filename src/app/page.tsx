import AiChatAssistant from '@/components/ai/chat-assistant';
import CareerGuides from '@/components/landing/career-guides';
import Hero from '@/components/landing/hero';
import Rankings from '@/components/landing/rankings';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Rankings />
        <CareerGuides />
      </main>
      <Footer />
      <AiChatAssistant />
    </div>
  );
}
