export interface ChatInterfaceMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatInterfaceProps {
  className?: string;
}

export interface ChatInterfaceState {
  messages: ChatInterfaceMessage[];
  input: string;
  isLoading: boolean;
}