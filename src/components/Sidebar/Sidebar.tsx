'use client';

import {
  Button,
  Card,
  Text,
  Divider,
  Switch,
} from '@fluentui/react-components';
import {
  Add24Regular,
  Chat24Regular,
  Settings24Regular,
  WeatherMoon24Regular,
  WeatherSunny24Regular,
} from '@fluentui/react-icons';
import { useTheme } from 'next-themes';
import { SidebarProps, SidebarConversation } from './types';
import styles from './Sidebar.module.css';

const mockConversations: SidebarConversation[] = [
  {
    id: '1',
    title: 'How to use Excel formulas',
    lastMessage: 'Thanks for the help with VLOOKUP!',
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'PowerPoint presentation tips',
    lastMessage: 'Great advice on slide design.',
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    id: '3',
    title: 'Teams meeting best practices',
    lastMessage: 'These tips will improve our meetings.',
    updatedAt: new Date(Date.now() - 7200000),
  },
];

export function Sidebar({
  onNewChat,
  onConversationSelect,
  conversations = mockConversations,
  activeConversationId,
  className
}: SidebarProps) {
  const { theme, setTheme } = useTheme();

  const handleConversationClick = (conversationId: string) => {
    onConversationSelect?.(conversationId);
  };

  const handleThemeChange = (checked: boolean) => {
    setTheme(checked ? 'dark' : 'light');
  };

  return (
    <div className={`${styles.sidebar} ${className || ''}`}>
      <div className={styles.header}>
        <Text size={600} weight="semibold">
          M365 Copilot Fast
        </Text>
        <Button
          appearance="primary"
          icon={<Add24Regular />}
          onClick={onNewChat}
          className={styles.newChatButton}
        >
          New Chat
        </Button>
      </div>

      <Divider />

      <div className={styles.conversations}>
        <Text size={400} weight="medium" className={styles.sectionTitle}>
          Recent Conversations
        </Text>
        <div className={styles.conversationList}>
          {conversations.map((conversation) => (
            <Card
              key={conversation.id}
              className={`${styles.conversationItem} ${
                activeConversationId === conversation.id ? styles.active : ''
              }`}
            >
              <Button
                appearance="subtle"
                icon={<Chat24Regular />}
                className={styles.conversationButton}
                onClick={() => handleConversationClick(conversation.id)}
              >
                <div className={styles.conversationContent}>
                  <Text className={styles.conversationTitle}>
                    {conversation.title}
                  </Text>
                  {conversation.lastMessage && (
                    <Text size={200} className={styles.lastMessage}>
                      {conversation.lastMessage}
                    </Text>
                  )}
                </div>
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <div className={styles.footer}>
        <Divider />
        <div className={styles.settings}>
          <div className={styles.themeToggle}>
            <Text size={300}>Dark Mode</Text>
            <Switch
              checked={theme === 'dark'}
              onChange={(_, data) => handleThemeChange(data.checked)}
              checkedIcon={<WeatherMoon24Regular />}
              uncheckedIcon={<WeatherSunny24Regular />}
            />
          </div>
          <Button
            appearance="subtle"
            icon={<Settings24Regular />}
            className={styles.settingsButton}
          >
            Settings
          </Button>
        </div>
      </div>
    </div>
  );
}