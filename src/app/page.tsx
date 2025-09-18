'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ChatInterface } from '@/components/ChatInterface';
import styles from './page.module.css';

export default function Home() {
  const [chatKey, setChatKey] = useState(0);

  const handleNewChat = () => {
    setChatKey(prev => prev + 1);
  };

  return (
    <div className={styles.page}>
      <Sidebar onNewChat={handleNewChat} />
      <main className={styles.main}>
        <ChatInterface key={chatKey} />
      </main>
    </div>
  );
}