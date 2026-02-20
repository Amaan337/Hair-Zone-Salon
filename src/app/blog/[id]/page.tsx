
'use client';

import React from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Calendar, User, ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function BlogPostDetail() {
  const { id } = useParams();
  const db = useFirestore();

  const postRef = useMemoFirebase(() => {
    if (!db || !id) return null;
    return doc(db, 'blogPosts', id as string);
  }, [db, id]);

  const { data: post, isLoading } = useDoc(postRef);

  const formatDate = (date: any) => {
    if (!date) return 'Recently';
    if (date.seconds) {
      return format(new Date(date.seconds * 1000), 'MMMM dd, yyyy');
    }
    try {
      return format(new Date(date), 'MMMM dd, yyyy');
    } catch (e) {
      return 'Recently';
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 max-w-4xl mx-auto px-6 space-y-8">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-[400px] w-full rounded-3xl" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-40 text-center space-y-6 px-6">
          <h1 className="text-4xl font-bold">Post Not Found</h1>
          <p className="text-muted-foreground">The blog post you're looking for doesn't exist or has been removed.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <article className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2 -ml-4">
              <ChevronLeft className="w-4 h-4" /> Back to Blog
            </Button>
          </Link>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-sm text-primary font-semibold uppercase tracking-widest">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(post.publishDate)}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {post.authorName}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
              {post.title}
            </h1>
          </div>

          {post.thumbnailImageUrl && (
            <div className="relative h-[400px] md:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={post.thumbnailImageUrl}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground">
            {post.content.split('\n').map((para, i) => (
              para ? <p key={i} className="mb-6 leading-relaxed text-lg">{para}</p> : <br key={i} />
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
