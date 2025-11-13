"use client";

import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { generateShortLesson } from '@/ai/flows/generate-short-lesson';
import { generateQuizQuestions } from '@/ai/flows/generate-quiz-questions';
import { provideSubjectSpecificStudyTips } from '@/ai/flows/provide-subject-specific-study-tips';
import type { Message, ConversationContext, Subject, Mode, QuizData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Send } from 'lucide-react';
import { ChatMessage } from './message';
import { ActionButtons } from './action-buttons';
import { QuizView } from './quiz-view';
import { useToast } from '@/hooks/use-toast';
import { useChatScroll } from '@/hooks/use-chat-scroll';

const subjects: Subject[] = ['Math', 'English', 'Science'];

const modes: { label: string; value: Mode }[] = [
  { label: 'Short Lesson', value: 'lesson' },
  { label: 'Quiz', value: 'quiz' },
  { label: 'Study Tips', value: 'tips' },
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [context, setContext] = useState<ConversationContext>({ stage: 'awaiting_subject', subject: null, topic: null });
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const chatContainerRef = useChatScroll(messages);

  useEffect(() => {
    // Initial greeting
    addBotMessage(
      <>
        <p className="mb-4">👋 Hi! I’m your virtual tutor. What subject would you like help with today?</p>
        <ActionButtons
          options={subjects.map(s => ({ label: s, value: s }))}
          onSelect={handleSubjectSelect}
        />
      </>
    );
  }, []);

  const addMessage = (role: 'user' | 'bot', content: string | React.ReactNode) => {
    setMessages(prev => [...prev, { id: uuidv4(), role, content, timestamp: new Date() }]);
  };
  
  const addBotMessage = (content: string | React.ReactNode) => addMessage('bot', content);
  const addUserMessage = (content: string) => addMessage('user', content);

  const updateMessage = (id: string, newContent: string | React.ReactNode) => {
    setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, content: newContent } : msg));
  };

  const handleSubjectSelect = (subject: string) => {
    if (isLoading) return;
    addUserMessage(`I'd like to study ${subject}.`);
    setContext({ stage: 'awaiting_mode', subject: subject, topic: subject });

    setTimeout(() => {
      addBotMessage(
        <>
          <p className="mb-4">Great! Do you want a short lesson, a quiz, or some study tips for {subject}?</p>
          <ActionButtons options={modes} onSelect={(mode) => handleModeSelect(mode as Mode)} />
        </>
      );
    }, 500);
  };

  const handleModeSelect = async (mode: Mode) => {
    if (isLoading || !context.subject || !context.topic) return;
    setIsLoading(true);
    
    const selectedMode = modes.find(m => m.value === mode);
    if(selectedMode) {
      addUserMessage(selectedMode.label);
    }
    
    const loadingMessageId = uuidv4();
    addBotMessage(
        <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-75"></div>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-150"></div>
            <span className="text-sm text-muted-foreground">Generating...</span>
        </div>
    );

    try {
      let content;
      switch (mode) {
        case 'lesson':
          const lessonResult = await generateShortLesson({ subject: context.subject, topic: context.topic });
          content = <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: lessonResult.lesson.replace(/\n/g, '<br />') }} />;
          break;
        case 'quiz':
          const quizResult = await generateQuizQuestions({ subject: context.subject });
          content = <QuizView quiz={quizResult} onComplete={handleInteractionComplete} />;
          break;
        case 'tips':
          const tipsResult = await provideSubjectSpecificStudyTips({ subject: context.subject });
          content = <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: tipsResult.studyTips.replace(/\n/g, '<br />') }} />;
          break;
      }
      updateMessage(loadingMessageId, content);
      if (mode !== 'quiz') {
         setTimeout(() => handleInteractionComplete(), 500);
      }
    } catch (error) {
      console.error("AI Error:", error);
      updateMessage(loadingMessageId, "I'm sorry, I had trouble generating content. Please try again.");
      toast({ title: "Error", description: "Could not generate content from AI.", variant: "destructive" });
    } finally {
      setIsLoading(false);
      setContext(prev => ({ ...prev, stage: 'showing_content' }));
    }
  };

  const handleInteractionComplete = () => {
    addBotMessage(
      <>
        <p className="mb-4">Would you like to continue with {context.subject} or switch topics?</p>
        <ActionButtons
          options={[{ label: 'Continue', value: 'continue' }, { label: 'Switch Topic', value: 'switch' }]}
          onSelect={handleNextStep}
        />
      </>
    );
  };
  
  const handleNextStep = (choice: string) => {
    if (isLoading) return;
    if (choice === 'continue' && context.subject) {
      addUserMessage('Continue');
      setTimeout(() => {
        addBotMessage(
          <>
            <p className="mb-4">Great! What would you like to do next for {context.subject}?</p>
            <ActionButtons options={modes} onSelect={(mode) => handleModeSelect(mode as Mode)} />
          </>
        );
        setContext(prev => ({ ...prev, stage: 'awaiting_mode' }));
      }, 500);
    } else {
      addUserMessage('Switch Topic');
      setTimeout(() => {
        setContext({ stage: 'awaiting_subject', subject: null, topic: null });
        addBotMessage(
          <>
            <p className="mb-4">Alright! What subject would you like to help with now?</p>
            <ActionButtons
              options={subjects.map(s => ({ label: s, value: s }))}
              onSelect={handleSubjectSelect}
            />
          </>
        );
      }, 500);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isLoading) return;

    if (context.stage === 'awaiting_subject') {
      addUserMessage(trimmedInput);
      setInputValue('');
      
      const matchedSubject = subjects.find(s => s.toLowerCase() === trimmedInput.toLowerCase());
      if (matchedSubject) {
        handleSubjectSelect(matchedSubject);
      } else {
        setTimeout(() => addBotMessage("I can help with Math, English, or Science. Please pick one."), 500);
      }
    }
  };

  return (
    <Card className="w-full max-w-2xl h-[70vh] flex flex-col shadow-2xl rounded-xl bg-card/80 backdrop-blur-sm">
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} subject={context.subject} />
        ))}
      </div>
      <div className="border-t p-4">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-2">
          <Input
            type="text"
            placeholder={context.stage === 'awaiting_subject' ? "e.g., Math, English, Science" : "Select an option above..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading || context.stage !== 'awaiting_subject'}
            className="flex-1 bg-background/70"
            aria-label="Your message"
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={isLoading || context.stage !== 'awaiting_subject' || !inputValue} 
            className="bg-accent hover:bg-accent/90"
            aria-label="Send message"
          >
            <Send className="h-5 w-5 text-accent-foreground" />
          </Button>
        </form>
      </div>
    </Card>
  );
}
