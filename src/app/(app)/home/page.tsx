import { Suspense } from 'react';
import { CreatePostButton } from '@/components/feed/create-post';
import { PostsFeed, PostsFeedSkeleton } from '@/components/feed/posts-feed';
import { OnlineUsers, OnlineUsersSkeleton } from '@/components/home/online-users';

export default function HomePage() {
  return (
    <div>
      <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-card border-b">
        <h1 className="text-xl font-bold futuristic-font">Home</h1>
        <CreatePostButton />
      </header>
      
      <section className="bg-card border-b">
        <Suspense fallback={<OnlineUsersSkeleton />}>
          <OnlineUsers />
        </Suspense>
      </section>
      
      <section className="p-2 sm:p-4">
        <Suspense fallback={<PostsFeedSkeleton />}>
          <PostsFeed />
        </Suspense>
      </section>
    </div>
  );
}
