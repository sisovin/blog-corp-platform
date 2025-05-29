import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ArticleContext, AuthContext } from '../App';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '../components/ui';
import { formatDistanceToNow } from 'date-fns';

const HomePage: React.FC = () => {
    const articleContext = useContext(ArticleContext);
    const authContext = useContext(AuthContext);

    if (!articleContext || !authContext) {
        throw new Error('Context not found');
    }

    const { articles } = articleContext;
    const { currentUser } = authContext;

    // Get published articles sorted by date
    const publishedArticles = articles
        .filter(article => article.publishedAt)
        .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());

    const recentArticles = publishedArticles.slice(0, 3);
    const pastArticles = publishedArticles.slice(3);

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="text-center py-12 mb-12">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
                    Welcome to BlogCorp
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                    Your internal blog platform for sharing insights, updates, and knowledge across your organization.
                </p>
                {currentUser ? (
                    <div className="space-x-4">
                        <Link to="/dashboard">
                            <Button size="lg">Go to Dashboard</Button>
                        </Link>
                        <Link to="/create-article">
                            <Button variant="outline" size="lg">Write New Article</Button>
                        </Link>
                    </div>
                ) : (
                    <Link to="/auth">
                        <Button size="lg">Get Started</Button>
                    </Link>
                )}
            </section>

            {/* Recent Articles Section */}
            {recentArticles.length > 0 && (
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                            Recent Posts
                        </h2>
                        {publishedArticles.length > 3 && (
                            <Link to="/blog">
                                <Button variant="outline">View All Posts</Button>
                            </Link>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentArticles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                </section>
            )}

            {/* Past Articles Section */}
            {pastArticles.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-6">
                        Past Blog Posts
                    </h2>
                    <div className="space-y-4">
                        {pastArticles.map((article) => (
                            <ArticleListItem key={article.id} article={article} />
                        ))}
                    </div>
                </section>
            )}

            {/* Empty State */}
            {publishedArticles.length === 0 && (
                <section className="text-center py-12">
                    <div className="max-w-md mx-auto">
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-4">
                            No articles yet
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            Be the first to share your thoughts and insights with your team.
                        </p>
                        {currentUser && (
                            <Link to="/create-article">
                                <Button>Write First Article</Button>
                            </Link>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
};

// Article Card Component
interface ArticleCardProps {
    article: {
        id: string;
        title: string;
        content: string;
        authorName: string;
        publishedAt?: string;
        createdAt: string;
        slug: string;
    };
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    const excerpt = article.content.length > 150
        ? article.content.substring(0, 150) + '...'
        : article.content;

    return (
        <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{article.authorName}</Badge>
                    {article.publishedAt && (
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                            {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
                        </span>
                    )}
                </div>
                <CardTitle className="text-lg">
                    <Link
                        to={`/article/${article.slug}`}
                        className="hover:text-primary transition-colors"
                    >
                        {article.title}
                    </Link>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {excerpt}
                </p>
                <Link to={`/article/${article.slug}`}>
                    <Button variant="outline" size="sm">Read More</Button>
                </Link>
            </CardContent>
        </Card>
    );
};

// Article List Item Component
const ArticleListItem: React.FC<ArticleCardProps> = ({ article }) => {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                            <Link
                                to={`/article/${article.slug}`}
                                className="text-lg font-semibold hover:text-primary transition-colors"
                            >
                                {article.title}
                            </Link>
                            <Badge variant="secondary">{article.authorName}</Badge>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            {article.content.substring(0, 100)}...
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        {article.publishedAt && (
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
                            </span>
                        )}
                        <Link to={`/article/${article.slug}`}>
                            <Button variant="outline" size="sm">Read</Button>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default HomePage;
