import React, { useState } from 'react';

interface UploadArticlePageProps {
  onAddPost: (title: string, file: File) => Promise<void>;
  onNavigate: (page: string) => void;
}

const UploadArticlePage: React.FC<UploadArticlePageProps> = ({ onAddPost, onNavigate }) => {
  const [title, setTitle] = useState('');
  const [articleFile, setArticleFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setArticleFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !articleFile) {
        alert('Please enter an article title and select a file.');
        return;
    }
    
    setIsUploading(true);
    try {
        await onAddPost(title, articleFile);
        alert('Article published successfully!');
        
        // Reset form
        setTitle('');
        setArticleFile(null);
        // Navigate to blog page to see new article
        onNavigate('blog');
    } catch (error) {
        console.error("Failed to publish article:", error);
        alert('There was an error publishing your article. Please try again.');
    } finally {
        setIsUploading(false);
    }
  };

  return (
    <div className="animate-fade-in py-16 bg-brand-light-gray">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h1 className="font-serif text-4xl font-bold text-brand-dark">
              Upload New Article
            </h1>
            <p className="text-gray-600 mt-2">Fill out the form below to add a new post to the blog.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Article Title</label>
              <input type="text" name="title" id="title" value={title} onChange={handleTitleChange} required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-teal focus:border-brand-teal bg-white text-black" />
            </div>

            <div>
              <label htmlFor="article-file" className="block text-sm font-medium text-gray-700">Article File</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600 justify-center">
                    <label htmlFor="article-file-input" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-teal hover:text-brand-teal-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-teal">
                      <span>Upload a file</span>
                      <input id="article-file-input" name="article-file" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
                  {articleFile && (
                    <p className="text-sm text-gray-800 font-semibold pt-2" aria-live="polite">
                      Selected file: {articleFile.name}
                    </p>
                  )}
                  {!articleFile && (
                     <p className="text-sm text-gray-500 font-semibold pt-2">
                        No file chosen
                     </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <button type="submit" disabled={isUploading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-brand-dark hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {isUploading ? 'Publishing...' : 'Publish Article'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadArticlePage;