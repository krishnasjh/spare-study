'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/context/auth-context';
import { createPost } from '@/lib/actions/posts';
import { generateAIPost } from '@/ai/flows/ai-powered-post-generation';
import { Input } from '../ui/input';
import { Sparkles, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function CreatePostButton() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
            <Plus className="mr-2 h-4 w-4" /> Create Post
        </Button>
      </DialogTrigger>
      <DialogContent>
        <CreatePostForm closeDialog={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function CreatePostForm({ closeDialog }: { closeDialog: () => void }) {
  const { user, userData } = useAuth();
  const [content, setContent] = useState('');
  const [aiTopic, setAITopic] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGeneratePost = async () => {
    if (!aiTopic) {
        toast({
            title: "AI Topic Required",
            description: "Please enter a topic for the AI to write about.",
            variant: "destructive"
        });
        return;
    }
    setIsGenerating(true);
    try {
      const result = await generateAIPost({ topic: aiTopic });
      if (result.postContent) {
        setContent(result.postContent);
      }
    } catch (error) {
      console.error("AI post generation failed:", error);
      toast({
          title: "AI Generation Failed",
          description: "Could not generate post content. Please try again.",
          variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async () => {
    if (!content.trim() || !user || !userData) return;
    setIsSubmitting(true);
    try {
      await createPost({
        content,
        userId: user.uid,
        userName: userData.name || "Anonymous",
        userProfile: userData.profilePicture || "",
        isPremium: userData.isPremium || false,
        premiumType: userData.premiumType || null,
      });
      setContent('');
      setAITopic('');
      closeDialog();
      toast({ title: "Post created successfully!" });
    } catch (error) {
        console.error("Failed to create post:", error);
        toast({
            title: "Error Creating Post",
            description: "Could not create post. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle className="futuristic-font">Create a New Post</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <Textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="text-base"
        />
        <div className="space-y-2 p-4 border rounded-lg bg-muted/50">
            <label className="text-sm font-medium">AI Post Generator</label>
            <div className="flex gap-2">
                <Input 
                    placeholder="Enter a topic..." 
                    value={aiTopic}
                    onChange={(e) => setAITopic(e.target.value)}
                    disabled={isGenerating}
                />
                <Button onClick={handleGeneratePost} disabled={isGenerating}>
                    <Sparkles className="mr-2 h-4 w-4"/>
                    {isGenerating ? "Generating..." : "Generate"}
                </Button>
            </div>
            <DialogDescription className="text-xs">Let AI write an engaging post for you!</DialogDescription>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={closeDialog}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={isSubmitting || !content.trim()}>
            {isSubmitting ? 'Posting...' : 'Post'}
        </Button>
      </DialogFooter>
    </>
  );
}
