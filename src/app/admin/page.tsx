
'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';
import { useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, deleteDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Plus, Trash2, Edit2, Check, X, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { signInAnonymously } from 'firebase/auth';
import { useUser } from '@/firebase';
import Image from 'next/image';

export default function AdminDashboard() {
  const db = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [editingPost, setEditingPost] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [authorName, setAuthorName] = useState('');

  const blogQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'blogPosts');
  }, [db]);

  const { data: posts, isLoading } = useCollection(blogQuery);

  const handleSignIn = () => {
    signInAnonymously(auth);
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setThumbnailUrl('');
    setAuthorName('');
    setEditingPost(null);
    setIsAdding(false);
  };

  const handleSave = async () => {
    if (!db || !user) return;
    
    const id = editingPost?.id || doc(collection(db, 'blogPosts')).id;
    const postData = {
      id,
      title,
      content,
      slug: title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      thumbnailImageUrl: thumbnailUrl || 'https://picsum.photos/seed/blog/600/400',
      authorName: authorName || 'Unisex Premium Admin',
      publishDate: serverTimestamp(),
      authorId: user.uid
    };

    try {
      await setDoc(doc(db, 'blogPosts', id), postData);
      resetForm();
    } catch (error) {
      console.error("Error saving post:", error);
    }
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setTitle(post.title);
    setContent(post.content);
    setThumbnailUrl(post.thumbnailImageUrl);
    setAuthorName(post.authorName);
    setIsAdding(true);
  };

  const handleDelete = async (id: string) => {
    if (!db || !confirm('Are you sure you want to delete this post?')) return;
    try {
      await deleteDoc(doc(db, 'blogPosts', id));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  if (isUserLoading) return <div className="pt-40 text-center">Loading...</div>;

  if (!user) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-40 max-w-md mx-auto px-6 text-center space-y-6">
          <FileText className="w-16 h-16 text-muted-foreground mx-auto" />
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="text-muted-foreground">You must be logged in to manage the blog.</p>
          <Button onClick={handleSignIn} className="w-full">Sign In Anonymously (Demo)</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold">Admin <span className="text-primary">Dashboard</span></h1>
          {!isAdding && (
            <Button onClick={() => setIsAdding(true)} className="gap-2">
              <Plus className="w-4 h-4" /> New Post
            </Button>
          )}
        </div>

        {isAdding ? (
          <Card className="border-primary/20 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">{editingPost ? 'Edit Post' : 'Create New Post'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Title</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post Title" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Author Name</label>
                  <Input value={authorName} onChange={(e) => setAuthorName(e.target.value)} placeholder="Your Name" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Thumbnail URL</label>
                <Input value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Content</label>
                <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your blog post here..." className="min-h-[300px]" />
              </div>
              <div className="flex gap-4 pt-4">
                <Button onClick={handleSave} className="flex-1 gap-2">
                  <Check className="w-4 h-4" /> {editingPost ? 'Update Post' : 'Publish Post'}
                </Button>
                <Button variant="outline" onClick={resetForm} className="flex-1 gap-2">
                  <X className="w-4 h-4" /> Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {isLoading ? (
              <p>Loading posts...</p>
            ) : posts && posts.length > 0 ? (
              posts.map((post) => (
                <Card key={post.id} className="group hover:border-primary/50 transition-all">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                    <div className="relative w-32 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={post.thumbnailImageUrl || 'https://picsum.photos/seed/blog/100/100'} alt={post.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1 text-center md:text-left space-y-1">
                      <h3 className="text-xl font-bold">{post.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        By {post.authorName} • {post.publishDate?.seconds ? format(new Date(post.publishDate.seconds * 1000), 'MMM dd, yyyy') : 'Recently'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={() => handleEdit(post)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDelete(post.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-20 border-2 border-dashed rounded-3xl border-muted">
                <p className="text-muted-foreground">No posts found. Start by creating your first blog post!</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
