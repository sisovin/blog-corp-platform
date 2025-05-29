
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleContext, AuthContext } from '../App';
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Badge, Separator, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui';
import { Article } from '../types';
import { formatDistanceToNow } from 'date-fns';

const DashboardPage: React.FC = () => {
  const articleContext = useContext(ArticleContext);
  const authContext = useContext(AuthContext);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<string | null>(null);

  if (!articleContext || !authContext) throw new Error("Context not found");

  const { articles, deleteArticle } = articleContext;
  const { currentUser } = authContext;

  // Filter articles by current user
  const myArticles = articles.filter(article => article.authorId === currentUser?.id);
  const publishedArticles = myArticles.filter(article => article.publishedAt);
  const draftArticles = myArticles.filter(article => !article.publishedAt);

  const handleDeleteClick = (articleId: string) => {
    setArticleToDelete(articleId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (articleToDelete) {
      deleteArticle(articleToDelete);
      setDeleteDialogOpen(false);
      setArticleToDelete(null);
    }
  };

  const stats = {
    total: myArticles.length,
    published: publishedArticles.length,
    drafts: draftArticles.length,
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Article Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Manage your blog articles and content
          </p>
        </div>
        <Link to="/create-article">
          <Button size="lg" className="gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create New Article
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Articles</CardDescription>
            <CardTitle className="text-3xl">{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Published</CardDescription>
            <CardTitle className="text-3xl text-green-600 dark:text-green-400">{stats.published}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Drafts</CardDescription>
            <CardTitle className="text-3xl text-orange-600 dark:text-orange-400">{stats.drafts}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Articles Section */}
      {myArticles.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-2">
                No articles yet
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Start sharing your thoughts and insights with your team by creating your first article.
              </p>
              <Link to="/create-article">
                <Button>Create Your First Article</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Published Articles */}
          {publishedArticles.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-4">
                Published Articles ({publishedArticles.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {publishedArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} onDelete={handleDeleteClick} />
                ))}
              </div>
            </div>
          )}

          {/* Draft Articles */}
          {draftArticles.length > 0 && (
            <div>
              {publishedArticles.length > 0 && <Separator className="my-8" />}
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-4">
                Draft Articles ({draftArticles.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {draftArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} onDelete={handleDeleteClick} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Article</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this article? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Article Card Component
interface ArticleCardProps {
  article: Article;
  onDelete: (articleId: string) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onDelete }) => {
  const excerpt = article.content.length > 120
    ? article.content.substring(0, 120) + '...'
    : article.content;

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2 flex-1">
            {article.title}
          </CardTitle>
          <Badge variant={article.publishedAt ? "default" : "secondary"}>
            {article.publishedAt ? "Published" : "Draft"}
          </Badge>
        </div>
        <CardDescription className="text-sm">
          Created {formatDistanceToNow(new Date(article.createdAt), { addSuffix: true })}
          {article.publishedAt && (
            <>
              <br />
              Published {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
            </>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
          {excerpt}
        </p>
      </CardContent>

      <CardFooter className="gap-2 pt-0">
        {article.publishedAt && (
          <Link to={`/article/${article.slug}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View
            </Button>
          </Link>
        )}
        <Link to={`/edit-article/${article.id}`} className="flex-1">
          <Button variant="secondary" size="sm" className="w-full">
            Edit
          </Button>
        </Link>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(article.id)}
          className="px-3"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DashboardPage;
