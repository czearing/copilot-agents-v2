'use client';

import { useState } from 'react';
import {
  Button,
  Input,
  Card,
  CardHeader,
  Text,
  Avatar,
  Spinner
} from '@fluentui/react-components';
import { Send24Regular, Person24Regular, Bot24Regular } from '@fluentui/react-icons';
import { ChatInterfaceProps, ChatInterfaceMessage } from './types';
import styles from './ChatInterface.module.css';

export function ChatInterface({ className }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatInterfaceMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatInterfaceMessage = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const assistantMessage: ChatInterfaceMessage = {
        id: (Date.now() + 1).toString(),
        content: `I'm M365 Copilot Fast! I received your message: "${currentInput}". This is a demo response.`,
        role: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`${styles.chatContainer} ${className || ''}`}>
      <div className={styles.messagesContainer}>
        {messages.map((message) => (
          <div key={message.id} className={styles.messageWrapper}>
            <div className={`${styles.message} ${styles[message.role]}`}>
              <Avatar
                icon={message.role === 'user' ? <Person24Regular /> : <Bot24Regular />}
                size={32}
                className={styles.avatar}
              />
              <Card className={styles.messageCard}>
                <CardHeader>
                  <Text weight="semibold">
                    {message.role === 'user' ? 'You' : 'Copilot'}
                  </Text>
                  <Text size={200} className={styles.timestamp}>
                    {message.timestamp.toLocaleTimeString()}
                  </Text>
                </CardHeader>
                <Text>{message.content}</Text>
              </Card>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className={styles.messageWrapper}>
            <div className={`${styles.message} ${styles.assistant}`}>
              <Avatar icon={<Bot24Regular />} size={32} className={styles.avatar} />
              <Card className={styles.messageCard}>
                <Spinner size="small" label="Thinking..." />
              </Card>
            </div>
          </div>
        )}
      </div>

      <div className={styles.inputContainer}>
        <Input
          value={input}
          onChange={(_, data) => setInput(data.value)}
          placeholder="Ask me anything..."
          className={styles.input}
          onKeyDown={handleKeyDown}
        />
        <Button
          appearance="primary"
          icon={<Send24Regular />}
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
        >
          Send
        </Button>
      </div>
    </div>
  );
}