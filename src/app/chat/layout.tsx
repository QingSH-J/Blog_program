// src/app/chat/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chat - QsyRead",
  description: "Chat with AI about books and reading",
};

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="chat-layout">
      {children}
    </div>
  );
}