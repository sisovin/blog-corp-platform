
import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArticleContext, AuthContext } from '../App'; // Assuming contexts are exported from App.tsx
import { Avatar, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Textarea } from '../components/ui';
import { Article, Comment as CommentType } from '../types';

// CommentForm component (local to ArticlePage)
interface CommentFormProps {
  articleId: string;
  onCommentAdded: (comment: CommentType) => void;
}
const CommentForm: React.FC<CommentFormProps> = ({ articleId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const authContext = useContext(AuthContext);
  const authorName = authContext?.currentUser?.name || 'Anonymous';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const newComment: CommentType = {
      id: Date.now().toString(),
      articleId,
      authorName,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
    onCommentAdded(newComment);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6">
      <div>
        <Label htmlFor="comment" className="text-lg font-semibold">Leave a Comment</Label>
        <Textarea
          id="comment"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={authContext?.currentUser ? `Commenting as ${authorName}...` : "Write your comment..."}
          rows={4}
          className="mt-2"
        />
      </div>
      <Button type="submit">Post Comment</Button>
    </form>
  );
};


// Main ArticlePage component
const ArticlePage: React.FC = () => {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  
  const articleContext = useContext(ArticleContext);
  if (!articleContext) throw new Error("ArticleContext not found");
  const { articles, comments, addComment } = articleContext;

  useEffect(() => {
    const foundArticle = articles.find(art => art.slug === articleSlug && art.publishedAt);
    if (foundArticle) {
      setArticle(foundArticle);
    } else {
      // Handle article not found or not published - redirect or show error
      setArticle(null); 
    }
  }, [articleSlug, articles]);

  const articleComments = article ? comments.filter(comment => comment.articleId === article.id).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) : [];

  const handleCommentAdded = (comment: CommentType) => {
    addComment(comment);
  };

  if (!article) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-semibold mb-4">Article Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400">The article you are looking for does not exist or is not published.</p>
        <Link to="/dashboard">
          <Button variant="link" className="mt-4">Go to Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <article>
        <header className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-3 text-slate-900 dark:text-slate-100">{article.title}</h1>
          <div className="flex items-center space-x-3 text-sm text-slate-500 dark:text-slate-400">
            <Avatar fallback={article.authorName.substring(0,2)} className="h-8 w-8" />
            <span>By {article.authorName}</span>
            <span>&bull;</span>
            <span>Published on {new Date(article.publishedAt!).toLocaleDateString()}</span>
          </div>
        </header>
        
        <div className="prose prose-slate dark:prose-invert max-w-none leading-relaxed text-lg"
          dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }} 
          // Basic sanitization should be done on server/input for real app
        />
      </article>

      <hr className="my-12 border-slate-200 dark:border-slate-700" />

      {/* Comment Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Comments ({articleComments.length})</h2>
        {articleComments.length > 0 ? (
          <div className="space-y-6">
            {articleComments.map(comment => (
              <Card key={comment.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar fallback={comment.authorName.substring(0,2)} className="h-8 w-8" />
                    <div>
                      <CardTitle className="text-base">{comment.authorName}</CardTitle>
                      <CardDescription className="text-xs">{new Date(comment.createdAt).toLocaleString()}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{comment.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">No comments yet. Be the first to share your thoughts!</p>
        )}
        <CommentForm articleId={article.id} onCommentAdded={handleCommentAdded} />
      </section>
    </div>
  );
};

export default ArticlePage;
