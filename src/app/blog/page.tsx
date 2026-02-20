
'use client';

import React from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function BlogListingPage() {
  const db = useFirestore();

  const blogQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'blogPosts'), orderBy('publishDate', 'desc'));
  }, [db]);

  const { data: posts, isLoading } = useCollection(blogQuery);

  const formatDate = (date: any) => {
    if (!date) return 'Recently';
    if (date.seconds) {
      return format(new Date(date.seconds * 1000), 'MMM dd, yyyy');
    }
    try {
      return format(new Date(date), 'MMM dd, yyyy');
    } catch (e) {
      return 'Recently';
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <header className="pt-32 pb-16 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">Our <span className="text-primary">Blog</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Stay updated with the latest trends in grooming, hair care tips, and salon news.
          </p>
        </div>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[240px] w-full rounded-2xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post.id} className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border/50">
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={post.thumbnailImageUrl || 'https://picsum.photos/seed/blog/600/400'}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.publishDate)}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.authorName}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                      {post.content.substring(0, 150)}...
                    </p>
                    <Link href={`/blog/${post.id}`}>
                      <Button variant="link" className="p-0 h-auto text-primary font-bold gap-2">
                        Read More <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 space-y-6">
              <div className="bg-secondary/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-xl text-muted-foreground">No blog posts found yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
