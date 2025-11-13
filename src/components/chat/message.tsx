"use client";

import { cn } from '@/lib/utils';
import type { Message, Subject } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { User } from 'lucide-react';
import { SubjectIcon } from '../icons/subject-icons';

interface ChatMessageProps {
  message: Message;
  subject: Subject | string | null;
}

export function ChatMessage({ message, subject }: ChatMessageProps) {
  const { role, content } = message;
  const isUser = role === 'user';

  const avatar = isUser ? (
    <Avatar className="h-8 w-8">
      <AvatarFallback className="bg-primary/20 text-primary">
        <User className="h-5 w-5" />
      </AvatarFallback>
    </Avatar>
  ) : (
    <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-accent text-accent-foreground">
            <SubjectIcon subject={subject} className="h-5 w-5" />
        </AvatarFallback>
    </Avatar>
  );

  return (
    <div
      className={cn(
        'flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {avatar}
      <Card
        className={cn(
          'max-w-[75%] rounded-2xl',
          isUser ? 'rounded-br-none bg-primary/80 text-primary-foreground border-none' : 'rounded-bl-none bg-card'
        )}
      >
        <CardContent className="p-3 text-sm">
          {typeof content === 'string' ? <p>{content}</p> : content}
        </CardContent>
      </Card>
    </div>
  );
}
