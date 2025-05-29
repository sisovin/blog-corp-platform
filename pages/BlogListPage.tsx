import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArticleContext } from '../App';
import { Card, CardContent, Badge, Button, Input, Separator } from '../components/ui';
import { formatDistanceToNow } from 'date-fns';

const BlogListPage: React.FC = () => {
    const articleContext = useContext(ArticleContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAuthor, setSelectedAuthor] = useState<string>('');

    if (!articleContext) {
        throw new Error('ArticleContext not found');
    }

    const { articles } = articleContext;

    // Get published articles
    const publishedArticles = articles
        .filter(article => article.publishedAt)
        .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());

    // Get unique authors
    const authors = Array.from(new Set(publishedArticles.map(article => article.authorName)));

    // Filter articles based on search and author
    const filteredArticles = publishedArticles.filter(article => {
        const matchesSearch = searchTerm === '' ||
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.content.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesAuthor = selectedAuthor === '' || article.authorName === selectedAuthor;

        return matchesSearch && matchesAuthor;
    });

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50">
                    All Blog Posts
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Explore all published articles from our team
                </p>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <Input
                                placeholder="Search articles..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full"
                            />
                        </div>                        <div className="flex gap-2">
                            <select
                                value={selectedAuthor}
                                onChange={(e) => setSelectedAuthor(e.target.value)}
                                aria-label="Filter by author"
                                className="px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50"
                            >
                                <option value="">All Authors</option>
                                {authors.map(author => (
                                    <option key={author} value={author}>{author}</option>
                                ))}
                            </select>
                            {(searchTerm || selectedAuthor) && (
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setSelectedAuthor('');
                                    }}
                                >
                                    Clear
                                </Button>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                        {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
                    </h2>
                </div>

                {filteredArticles.length === 0 ? (
                    <Card className="text-center py-12">
                        <CardContent>
                            <div className="max-w-md mx-auto">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
                                    No articles found
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400">
                                    Try adjusting your search terms or filters.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {filteredArticles.map((article, index) => (
                            <div key={article.id}>
                                <ArticleListItem article={article} />
                                {index < filteredArticles.length - 1 && (
                                    <Separator className="mt-4" />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// Article List Item Component
interface ArticleListItemProps {
    article: {
        id: string;
        title: string;
        content: string;
        authorName: string;
        publishedAt?: string;
        slug: string;
    };
}

const ArticleListItem: React.FC<ArticleListItemProps> = ({ article }) => {
    const excerpt = article.content.length > 200
        ? article.content.substring(0, 200) + '...'
        : article.content;

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <Link
                                to={`/article/${article.slug}`}
                                className="text-xl font-semibold text-slate-900 dark:text-slate-50 hover:text-primary transition-colors"
                            >
                                {article.title}
                            </Link>
                        </div>

                        <div className="flex items-center gap-3 mb-3">
                            <Badge variant="secondary">{article.authorName}</Badge>
                            {article.publishedAt && (
                                <span className="text-sm text-slate-500 dark:text-slate-400">
                                    {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
                                </span>
                            )}
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                            {excerpt}
                        </p>

                        <Link to={`/article/${article.slug}`}>
                            <Button variant="outline" size="sm">
                                Read Article →
                            </Button>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default BlogListPage;
