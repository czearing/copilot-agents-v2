export interface SidebarConversation {
  id: string;
  title: string;
  lastMessage?: string;
  updatedAt: Date;
}

export interface SidebarProps {
  onNewChat: () => void;
  onConversationSelect?: (conversationId: string) => void;
  conversations?: SidebarConversation[];
  activeConversationId?: string;
  className?: string;
}

export interface SidebarThemeToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}