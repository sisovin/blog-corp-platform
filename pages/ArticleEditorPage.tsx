
import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArticleContext, AuthContext } from '../App';
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label, Textarea, Badge, Alert, AlertDescription, Separator } from '../components/ui';
import { Article } from '../types';

const ArticleEditorPage: React.FC = () => {
  const { articleId } = useParams<{ articleId?: string }>();
  const navigate = useNavigate();

  const articleContext = useContext(ArticleContext);
  const authContext = useContext(AuthContext);

  if (!articleContext || !authContext) throw new Error("Context not found");

  const { addArticle, updateArticle, articles } = articleContext;
  const { currentUser } = authContext;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (articleId) {
      const existingArticle = articles.find(art => art.id === articleId);
      if (existingArticle && currentUser && existingArticle.authorId === currentUser.id) {
        setTitle(existingArticle.title);
        setContent(existingArticle.content);
        setIsEditing(true);
        setCurrentArticle(existingArticle);
      } else {
        navigate('/dashboard');
      }
    } else {
      setIsEditing(false);
      setTitle('');
      setContent('');
      setCurrentArticle(null);
    }
  }, [articleId, articles, currentUser, navigate]);

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleSubmit = async (publish: boolean) => {
    if (!currentUser) {
      setError("You must be logged in to create or edit articles.");
      navigate('/auth');
      return;
    }

    if (!title.trim() || !content.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    setIsSaving(true);
    setError('');

    try {
      const articleData = {
        title: title.trim(),
        content: content.trim(),
        authorId: currentUser.id,
        authorName: currentUser.name,
      };

      if (isEditing && currentArticle) {
        updateArticle({
          ...currentArticle,
          ...articleData,
          publishedAt: publish
            ? (currentArticle.publishedAt || new Date().toISOString())
            : currentArticle.publishedAt
        });
      } else {
        const newSlug = generateSlug(title);
        addArticle({
          ...articleData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          slug: newSlug,
          publishedAt: publish ? new Date().toISOString() : undefined,
        });
      }

      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save article. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleUnpublish = async () => {
    if (!currentArticle) return;

    setIsSaving(true);
    try {
      updateArticle({ ...currentArticle, publishedAt: undefined });
      await new Promise(resolve => setTimeout(resolve, 300));
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to unpublish article.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!currentUser) {
    navigate('/auth');
    return <p>Redirecting...</p>;
  }

  const wordCount = content.trim().split(/\s+/).length;
  const charCount = content.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            {isEditing ? 'Edit Article' : 'Create New Article'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            {isEditing
              ? `Editing "${currentArticle?.title}"`
              : 'Share your thoughts and insights with your team'
            }
          </p>
        </div>
        <div className="flex items-center gap-2">
          {currentArticle && (
            <Badge variant={currentArticle.publishedAt ? "default" : "secondary"}>
              {currentArticle.publishedAt ? "Published" : "Draft"}
            </Badge>
          )}
          <Link to="/dashboard">
            <Button variant="outline">
              ← Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Article Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base font-medium">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter your article title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg"
                  disabled={isSaving}
                />
                {title && (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Slug: {generateSlug(title)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="content" className="text-base font-medium">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your article content here... You can use markdown-style formatting."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={20}
                  className="min-h-[500px] text-base leading-relaxed"
                  disabled={isSaving}
                />
              </div>

              {/* Preview Section */}
              {content && (
                <div className="space-y-2">
                  <Label className="text-base font-medium">Preview</Label>
                  <Card className="p-4 max-h-60 overflow-y-auto bg-slate-50 dark:bg-slate-900">
                    <div className="prose prose-sm max-w-none">
                      <h3 className="text-lg font-semibold mb-2">{title || 'Untitled'}</h3>
                      <div
                        className="text-slate-700 dark:text-slate-300"
                        dangerouslySetInnerHTML={{
                          __html: content.substring(0, 300).replace(/\n/g, '<br />') + (content.length > 300 ? '...' : '')
                        }}
                      />
                    </div>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Words:</span>
                <span className="text-sm font-medium">{wordCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Characters:</span>
                <span className="text-sm font-medium">{charCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Read time:</span>
                <span className="text-sm font-medium">~{Math.max(1, Math.ceil(wordCount / 200))} min</span>
              </div>
            </CardContent>
          </Card>

          {/* Actions Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleSubmit(false)}
                disabled={isSaving || !title.trim() || !content.trim()}
              >
                {isSaving ? 'Saving...' : 'Save as Draft'}
              </Button>

              <Button
                className="w-full"
                onClick={() => handleSubmit(true)}
                disabled={isSaving || !title.trim() || !content.trim()}
              >
                {isSaving ? 'Publishing...' : (isEditing ? 'Update & Publish' : 'Publish Now')}
              </Button>

              {isEditing && currentArticle?.publishedAt && (
                <>
                  <Separator />
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to unpublish this article? It will become a draft.")) {
                        handleUnpublish();
                      }
                    }}
                    disabled={isSaving}
                  >
                    {isSaving ? 'Unpublishing...' : 'Unpublish'}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Writing Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <p>• Use line breaks for paragraphs</p>
                <p>• Aim for 200-500 words for good engagement</p>
                <p>• Include a clear introduction</p>
                <p>• Use headings to structure content</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditorPage;
