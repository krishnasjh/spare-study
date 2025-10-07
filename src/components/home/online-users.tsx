'use client';

import { useEffect, useState } from 'react';
import { ref, onValue, query, orderByChild, equalTo, limitToFirst } from 'firebase/database';
import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/context/auth-context';
import { Star } from 'lucide-react';

interface OnlineUser extends User {
  uid: string;
}

export function OnlineUsers() {
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const router = useRouter();
  const { user: currentUser } = useAuth();


  useEffect(() => {
    if(!currentUser) return;
    const usersRef = ref(db, 'users');
    const onlineUsersQuery = query(usersRef, orderByChild('online'), equalTo(true), limitToFirst(10));

    const unsubscribe = onValue(onlineUsersQuery, (snapshot) => {
      const users: OnlineUser[] = [];
      snapshot.forEach((childSnapshot) => {
        // Exclude current user and admins from the list
        if (childSnapshot.key !== currentUser.uid && !childSnapshot.val().isAdmin) {
          users.push({ uid: childSnapshot.key!, ...childSnapshot.val() });
        }
      });
      setOnlineUsers(users);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleUserClick = (userId: string) => {
    if (!currentUser) return;
    const chatId = [currentUser.uid, userId].sort().join('_');
    router.push(`/messages/${chatId}`);
  };

  return (
    <div className="p-4">
      <div className="flex items-center gap-6 overflow-x-auto pb-2 no-scrollbar">
        {onlineUsers.map((user) => (
          <div key={user.uid} className="text-center cursor-pointer flex-shrink-0" onClick={() => handleUserClick(user.uid)}>
            <div className="relative">
              <Avatar className="h-16 w-16 border-2 border-accent">
                <AvatarImage src={user.profilePicture} alt={user.name} />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 border-2 border-card" />
              {user.isPremium && (
                <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400">
                  <Star className="h-3 w-3 text-white" fill="white" />
                </div>
              )}
            </div>
            <p className="mt-2 text-xs text-muted-foreground truncate w-16">{user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OnlineUsersSkeleton() {
    return (
        <div className="p-4">
            <div className="flex items-center gap-6 overflow-x-auto pb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="text-center flex-shrink-0">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <Skeleton className="h-3 w-12 rounded-md mt-2 mx-auto" />
                    </div>
                ))}
            </div>
        </div>
    );
}
