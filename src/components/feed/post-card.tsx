'use client';
import type { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageCircle, ThumbsUp } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { likePost } from '@/lib/actions/posts';
import { formatDistanceToNow } from 'date-fns';
import { getInitials } from '@/lib/utils';
import { useState, useTransition } from 'react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export function PostCard({ post }: { post: Post }) {
  const { user } = useAuth();
  const [isPending, startTransition] = useTransition();

  const initialLikeCount = post.likes ? Object.keys(post.likes).length : 0;
  const initialIsLiked = !!(user && post.likes && post.likes[user.uid]);

  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isLiked, setIsLiked] = useState(initialIsLiked);

  const handleLike = () => {
    if (!user) {
        toast({ title: "Please log in to like posts.", variant: "destructive" });
        return;
    }
    
    // Optimistic update
    setIsLiked(prev => !prev);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);

    startTransition(async () => {
      const result = await likePost(post.id, user.uid);
      if (!result.success) {
        // Revert optimistic update on failure
        setIsLiked(initialIsLiked);
        setLikeCount(initialLikeCount);
        toast({ title: "Failed to like post.", variant: "destructive" });
      }
    });
  }

  const commentCount = post.comments ? Object.keys(post.comments).length : 0;
  
  return (
    <Card className={cn(post.isPremium && 'border-yellow-400 bg-yellow-50/50 dark:bg-yellow-900/10')}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={post.userProfile} alt={post.userName} />
            <AvatarFallback>{getInitials(post.userName)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.userName}</p>
            <p className="text-xs text-muted-foreground">
              {post.timestamp ? formatDistanceToNow(new Date(post.timestamp), { addSuffix: true }) : 'just now'}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-base whitespace-pre-wrap">{post.content}</p>
      </CardContent>
      <CardFooter className="flex justify-around border-t pt-2 mt-2">
        <Button variant="ghost" onClick={handleLike} disabled={isPending} className={cn(isLiked && 'text-primary')}>
          <ThumbsUp className={cn("mr-2 h-4 w-4", isLiked && "fill-current")} />
          {likeCount}
        </Button>
        <Button variant="ghost">
          <MessageCircle className="mr-2 h-4 w-4" />
          {commentCount}
        </Button>
      </CardFooter>
    </Card>
  );
}
