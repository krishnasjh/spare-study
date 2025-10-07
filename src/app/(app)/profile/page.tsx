'use client';

import { useAuth } from "@/context/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { PostsFeed, PostsFeedSkeleton } from "@/components/feed/posts-feed";
import { Suspense } from "react";
import { SettingsSheet } from "@/components/profile/settings-sheet";
import { CreatePostButton } from "@/components/feed/create-post";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
    const { user, userData, loading } = useAuth();

    if (loading || !userData) {
        return <ProfilePageSkeleton />;
    }

    return (
        <div>
            <header className="p-4 flex flex-col items-center bg-card border-b text-center">
                <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                    <AvatarImage src={userData.profilePicture} alt={userData.name} />
                    <AvatarFallback>{getInitials(userData.name)}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold futuristic-font">{userData.name}</h2>
                <p className="text-muted-foreground mt-2 max-w-md">{userData.bio}</p>
                <div className="flex gap-2 mt-4">
                    <CreatePostButton />
                    <SettingsSheet />
                </div>
            </header>
            <main className="p-2 sm:p-4">
                <h3 className="text-lg font-semibold mb-4 px-2">My Posts</h3>
                <Suspense fallback={<PostsFeedSkeleton />}>
                    <PostsFeed userId={user?.uid} />
                </Suspense>
            </main>
        </div>
    );
}

function ProfilePageSkeleton() {
    return (
         <div>
            <header className="p-4 flex flex-col items-center bg-card border-b text-center">
                <Skeleton className="h-24 w-24 rounded-full mb-4" />
                <Skeleton className="h-8 w-48 mb-2" />
                <Skeleton className="h-4 w-64" />
                <div className="flex gap-2 mt-4">
                    <Skeleton className="h-10 w-28" />
                    <Skeleton className="h-10 w-28" />
                </div>
            </header>
            <main className="p-2 sm:p-4">
                <h3 className="text-lg font-semibold mb-4 px-2">My Posts</h3>
                <PostsFeedSkeleton />
            </main>
        </div>
    )
}
