import { Sidebar } from "./Sidebar";
import { MainContent } from "./MainContent";
import { mockChatHistory, mockUser } from "@/lib/mock-data";

export function ChatLayout() {
  return (
    <div className="flex h-dvh overflow-hidden bg-zinc-950">
      <Sidebar chatHistory={mockChatHistory} user={mockUser} />
      <MainContent />
    </div>
  );
}
