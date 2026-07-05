export interface ChatHistoryItem {
  id: string;
  title: string;
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  initials: string;
}

export const mockChatHistory: ChatHistoryItem[] = [
  { id: "1", title: "Build a dashboard UI", updatedAt: "Today" },
  { id: "2", title: "React component library", updatedAt: "Today" },
  { id: "3", title: "API integration patterns", updatedAt: "Yesterday" },
  { id: "4", title: "Landing page redesign", updatedAt: "Yesterday" },
  { id: "5", title: "Authentication flow", updatedAt: "Previous 7 days" },
  { id: "6", title: "Database schema design", updatedAt: "Previous 7 days" },
  { id: "7", title: "Mobile responsive layout", updatedAt: "Previous 7 days" },
  { id: "8", title: "Dark mode implementation", updatedAt: "Previous 7 days" },
  { id: "9", title: "Performance optimization", updatedAt: "Previous 30 days" },
  { id: "10", title: "Testing strategy", updatedAt: "Previous 30 days" },
];

export const mockUser: UserProfile = {
  name: "Alex Morgan",
  email: "alex@example.com",
  initials: "AM",
};

export const availableModels = [
  { id: "gpt-5.5", name: "GPT-5.5", description: "Most capable model" },
  { id: "gpt-5", name: "GPT-5", description: "Fast and efficient" },
  { id: "gpt-4.1", name: "GPT-4.1", description: "Legacy model" },
] as const;
