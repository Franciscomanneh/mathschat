import { ChatInterface } from '@/components/chat/chat-interface';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow flex items-center justify-center p-4">
        <ChatInterface />
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        This is a demo tutor chatbot created by Francisco Manneh.
      </footer>
    </div>
  );
}
