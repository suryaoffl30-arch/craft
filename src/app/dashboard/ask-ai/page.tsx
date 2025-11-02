'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { aiCareerAssistant } from '@/ai/flows/ai-career-assistant';

export default function AskAiPage() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse('');
    try {
      const result = await aiCareerAssistant({ query });
      setResponse(result.response);
    } catch (error) {
      setResponse('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Ask CareerCraft AI
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Ask anything about career paths, skills, or interview tips..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            rows={5}
          />
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Get Advice
          </Button>
        </CardContent>
      </Card>
      {response && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">
              AI Response
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{response}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
