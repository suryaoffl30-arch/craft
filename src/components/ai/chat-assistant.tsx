'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Loader2, MessageSquare, Send, User, X } from 'lucide-react';
import { FormEvent, useState, useRef, useEffect } from 'react';
import { aiCareerAssistant } from '@/ai/flows/ai-career-assistant';
import { v4 as uuidv4 } from 'uuid';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

const defaultQuestions = [
    "What skills do I need for Data Analyst?",
    "Suggest a roadmap for Frontend Developer.",
];

export default function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
        setMessages([
            { id: uuidv4(), role: 'assistant', text: "Hello! I’m CareerCraft AI Assistant. How can I help you today?" }
        ]);
    } else {
        setMessages([]);
        setInput('');
    }
  }, [isOpen]);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent, query?: string) => {
    e.preventDefault();
    const userQuery = query || input;
    if (!userQuery.trim()) return;

    const userMessage: Message = { id: uuidv4(), role: 'user', text: userQuery };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await aiCareerAssistant({ query: userQuery });
      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        text: result.response,
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        text: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div
        id="ask-ai"
        className="fixed bottom-4 right-4 z-50"
      >
        <Button
          size="icon"
          className="rounded-full w-14 h-14 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <MessageSquare />}
          <span className="sr-only">Toggle AI Chat</span>
        </Button>
      </div>

      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-full max-w-sm">
          <Card className="flex flex-col h-[60vh] shadow-2xl">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 font-headline">
                <Bot /> Ask CareerCraft
              </CardTitle>
              <CardDescription>Your personal AI career assistant.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                    <div className="p-4 space-y-4">
                        {messages.map(message => (
                            <div key={message.id} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                                {message.role === 'assistant' && <div className="p-2 rounded-full bg-primary/10 text-primary"><Bot size={20} /></div>}
                                <div className={`rounded-lg px-4 py-2 max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                                </div>
                                {message.role === 'user' && <div className="p-2 rounded-full bg-secondary text-foreground"><User size={20} /></div>}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-full bg-primary/10 text-primary"><Bot size={20} /></div>
                                <div className="rounded-lg px-4 py-2 bg-secondary">
                                    <Loader2 className="animate-spin h-5 w-5 text-muted-foreground" />
                                </div>
                            </div>
                        )}
                        {messages.length <= 1 && (
                            <div className="space-y-2 pt-4">
                                {defaultQuestions.map(q => (
                                    <Button key={q} variant="outline" size="sm" className="w-full" onClick={(e) => handleSubmit(e, q)}>
                                        {q}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
                <Input
                  id="message"
                  placeholder="Type your message..."
                  className="flex-1"
                  autoComplete="off"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}
