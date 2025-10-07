'use client';

import { useEffect, useState } from 'react';
import { ref, onValue, query, orderByChild, limitToLast, equalTo } from 'firebase/database';
import { db } from '@/lib/firebase';
import type { Post } from '@/lib/types';
import { PostCard } from './post-card';
import { Skeleton } from '@/components/ui/skeleton';

export function PostsFeed({ userId }: { userId?: string }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let postsQuery;
    const postsRef = ref(db, 'posts');

    if (userId) {
        postsQuery = query(postsRef, orderByChild('userId'), equalTo(userId));
    } else {
        postsQuery = query(postsRef, orderByChild('timestamp'), limitToLast(50));
    }

    const unsubscribe = onValue(postsQuery, (snapshot) => {
      const postsData: Post[] = [];
      snapshot.forEach((childSnapshot) => {
        postsData.push({ id: childSnapshot.key!, ...childSnapshot.val() });
      });
      setPosts(postsData.reverse());
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  if (loading) {
    return <PostsFeedSkeleton />;
  }

  if (posts.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10">
        <p>{userId ? "This user hasn't posted anything yet." : "No posts yet. Be the first!"}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export function PostsFeedSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="p-4 border rounded-lg bg-card">
          <div className="flex items-center gap-3 mb-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-4/5" />
          <div className="flex justify-around mt-4 pt-4 border-t">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
