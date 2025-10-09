import { AIChat } from '@/components/AIChat';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Languages, Lock, Mic, Volume2 } from 'lucide-react';

export default function Chat() {
  const feelings = [
    { emoji: '😀', label: 'Happy' },
    { emoji: '🙂', label: 'Okay' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😕', label: 'Worried' },
    { emoji: '😟', label: 'Stressed' }
  ];

  const activities = [
    { title: 'Deep breathing exercise', mins: '3 min' },
    { title: 'Mindful meditation', mins: '10 min' },
    { title: 'Gratitude journaling', mins: '5 min' },
    { title: 'Progressive muscle relaxation', mins: '15 min' }
  ];

  return (
    <div className="container mx-auto py-6 px-4">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">SERENE Companion</h1>
          <p className="text-sm text-muted-foreground">AI-powered mental health support • Multilingual • Voice-enabled</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Languages className="h-4 w-4" />
            <span>us English</span>
          </Button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Chat */}
        <div className="lg:col-span-8">
          <AIChat />
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">How are you feeling?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                {feelings.map((f) => (
                  <button key={f.label} className="text-2xl hover:scale-110 transition-transform" aria-label={f.label}>
                    {f.emoji}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Chat Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Mic className="h-4 w-4" />
                  <span>Voice Input</span>
                </div>
                <Switch disabled />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Volume2 className="h-4 w-4" />
                  <span>Text-to-Speech</span>
                </div>
                <Switch disabled />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Languages className="h-4 w-4" />
                  <span>Language</span>
                </div>
                <Badge variant="outline">us English</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Lock className="h-4 w-4" />
                  <span>Privacy Mode</span>
                </div>
                <Badge variant="secondary">Secure</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Suggested Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activities.map((a) => (
                <div key={a.title} className="flex items-center justify-between rounded-md border p-3">
                  <div className="text-sm font-medium">{a.title}</div>
                  <Badge variant="outline">{a.mins}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-red-300">
            <CardContent className="p-4">
              <div className="mb-2 text-sm text-muted-foreground">Need Immediate Help?</div>
              <Button className="w-full" variant="destructive">Crisis Support</Button>
              <Separator className="my-2" />
              <p className="text-xs text-muted-foreground">Available 24/7 for urgent mental health support</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}