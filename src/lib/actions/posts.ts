'use server';

import { db } from '@/lib/firebase';
import { ref, runTransaction, push, serverTimestamp } from 'firebase/database';
import { revalidatePath } from 'next/cache';

type PostData = {
  content: string;
  userId: string;
  userName: string;
  userProfile: string;
  isPremium: boolean;
  premiumType: string | null;
}

export async function createPost(postData: PostData) {
  try {
    const postsRef = ref(db, 'posts');
    const newPost = {
      ...postData,
      timestamp: serverTimestamp(),
      likes: {},
      comments: {},
    };
    await push(postsRef, newPost);
    revalidatePath('/home');
    revalidatePath(`/profile`);
    return { success: true };
  } catch (error) {
    console.error("Create post error:", error);
    if (error instanceof Error) {
        return { success: false, error: error.message };
    }
    return { success: false, error: "Failed to create post." };
  }
}

export async function likePost(postId: string, userId: string) {
  const postLikesRef = ref(db, `posts/${postId}/likes/${userId}`);
  
  try {
    await runTransaction(postLikesRef, (currentData) => {
      if (currentData === null) {
        return true; // like
      } else {
        return null; // unlike
      }
    });
    // Revalidate to ensure like counts are accurate for SSR/SSG pages if needed,
    // but client-side optimistic update handles the immediate UI change.
    revalidatePath('/home');
    return { success: true };
  } catch (error) {
    console.error("Like post error:", error);
     if (error instanceof Error) {
        return { success: false, error: error.message };
    }
    return { success: false, error: "Failed to update like status." };
  }
}
