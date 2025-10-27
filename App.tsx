
import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Footer from './components/Footer';
import BlogPage from './components/BlogPage';
import BlogPostLayout from './components/BlogPostLayout';
import CommunityPage from './components/CommunityPage';
import ApplyPage from './components/ApplyPage';
import PerksPage from './components/PerksPage';
import FaqPage from './components/FaqPage';
import LoginPage from './components/LoginPage';
import UploadArticlePage from './components/UploadArticlePage';
import { initialPosts, Post } from './data/posts';
import { GoogleGenAI, Modality } from "@google/genai";

async function extractTextFromPdf(file: File): Promise<string> {
  const pdfjsLib = (window as any).pdfjsLib;
  if (!pdfjsLib) {
    throw new Error('pdf.js library not loaded.');
  }
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    // Join all text items with a newline to preserve some structure
    text += textContent.items
      .map((item: any) => item.str || '') // Handle non-text items
      .join('\n');
    text += '\n\n'; // Use a double newline as a separator between pages
  }
  return text;
}

async function extractHtmlFromDocx(file: File): Promise<string> {
  const mammoth = (window as any).mammoth;
  if (!mammoth) {
    throw new Error('mammoth.js library not loaded.');
  }
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer: arrayBuffer });
  return result.value; // The generated HTML
}

const adminEmails = ['abcd@gmail.com', 'defg@gmail.com'];

interface User {
  email: string;
  password?: string;
}

const App: React.FC = () => {
  const [page, setPage] = useState('home');
  const [blogCategory, setBlogCategory] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<string | null>(() => sessionStorage.getItem('currentUser'));
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const savedUsers = localStorage.getItem('users');
      return savedUsers ? JSON.parse(savedUsers) : [];
    } catch (error) {
      console.error("Failed to load users from localStorage", error);
      return [];
    }
  });
  
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const savedUserPostsJSON = localStorage.getItem('userBlogPosts');
      const userPosts: Post[] = savedUserPostsJSON ? JSON.parse(savedUserPostsJSON) : [];

      // Rehydrate user posts from raw content to JSX content
      const rehydratedUserPosts = userPosts.map(post => {
        if (post.rawContent && post.contentType) {
          if (post.contentType === 'html') {
            post.content = <div dangerouslySetInnerHTML={{ __html: post.rawContent }} />;
          } else if (post.contentType === 'text') {
            const paragraphs = post.rawContent.split(/[\n\r]{2,}/).filter(p => p.trim() !== '');
            post.content = (
              <div>
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph.replace(/[\n\r]/g, ' ').trim()}</p>
                ))}
              </div>
            );
          }
        }
        return post;
      });

      return [...rehydratedUserPosts, ...initialPosts];
    } catch (error) {
      console.error("Failed to load posts from localStorage", error);
      return initialPosts;
    }
  });

  const handleNavigate = (target: string, category?: string) => {
    setPage(target);
    setBlogCategory(category || null);
    window.scrollTo(0, 0);
  };

  const handleLogin = (email: string, password: string): boolean => {
    if ((email === 'abcd@gmail.com' || email === 'defg@gmail.com') && password === 'password123') {
      setCurrentUser(email);
      sessionStorage.setItem('currentUser', email);
      return true;
    }
    const user = users.find(u => u.email === email);
    if (user && user.password === password) {
      setCurrentUser(email);
      sessionStorage.setItem('currentUser', email);
      return true;
    }
    return false;
  };

  const handleSignUp = (email: string, password: string): boolean => {
    if (users.find(u => u.email === email) || adminEmails.includes(email)) {
      alert('An account with this email already exists.');
      return false;
    }
    const newUser: User = { email, password };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Auto-login after sign up
    setCurrentUser(email);
    sessionStorage.setItem('currentUser', email);
    return true;
  }

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('currentUser');
    handleNavigate('home');
  };

  const handleDeletePost = (slug: string) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    setPosts(prevPosts => {
      const updatedPosts = prevPosts.filter(p => p.slug !== slug);
      try {
        const userPosts = updatedPosts.filter(p => p.author === 'Community Contributor');
        const postsToStore = userPosts.map(({ content, ...rest }) => rest);
        localStorage.setItem('userBlogPosts', JSON.stringify(postsToStore));
      } catch (error) {
        console.error("Failed to update posts in localStorage after deletion", error);
      }
      return updatedPosts;
    });

    // Navigate away from the deleted post
    handleNavigate('blog');
  };

  const handleAddPost = async (title: string, file: File) => {
    const newSlug = `blog-post-${title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')}`;
    
    let articleContent: React.ReactNode;
    let excerpt = `An article about "${title}" uploaded by a user.`;
    let imageUrl = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop';
    let rawContent = '';
    let contentType: 'html' | 'text' | 'unsupported' = 'unsupported';

    if (file.type === 'application/pdf') {
      try {
        const content = await extractTextFromPdf(file);
        let processedContent = content.trim();

        const firstLine = processedContent.split(/[\n\r]/)[0].trim();
        if (firstLine.toLowerCase() === title.trim().toLowerCase()) {
          processedContent = processedContent.substring(firstLine.length).trim();
        }

        rawContent = processedContent;
        contentType = 'text';

        const paragraphs = processedContent.split(/[\n\r]{2,}/).filter(p => p.trim() !== '');
        articleContent = (
          <div>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph.replace(/[\n\r]/g, ' ').trim()}</p>
            ))}
          </div>
        );
        excerpt = paragraphs.join(' ').trim().substring(0, 150) + (paragraphs.join(' ').length > 150 ? '...' : '');
      } catch (error) {
        console.error("Error processing PDF:", error);
        articleContent = (
          <>
            <p>There was an error processing the PDF file: <strong>{file.name}</strong>.</p>
            <p>Please ensure it is a valid PDF. Placeholder content is shown instead.</p>
          </>
        )
      }
    } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') { // .docx
      try {
        const htmlContent = await extractHtmlFromDocx(file);
        contentType = 'html';

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;

        const elements = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6, p');
        for (const element of elements) {
            if (element.textContent?.trim().toLowerCase() === title.trim().toLowerCase()) {
                element.remove();
                break; 
            }
        }

        const images = tempDiv.getElementsByTagName('img');
        if (images.length > 0) {
            imageUrl = images[0].src;
            images[0].remove();
        } else {
            // No image found in the doc, generate one.
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const response = await ai.models.generateContent({
                    model: 'flash-image',
                    contents: {
                        parts: [{
                            text: `A professional, high-quality banner image for a blog post titled: "${title}"`
                        }],
                    },
                    config: {
                        responseModalities: [Modality.IMAGE],
                    },
                });

                for (const part of response.candidates[0].content.parts) {
                    if (part.inlineData) {
                        const base64ImageBytes: string = part.inlineData.data;
                        imageUrl = `data:image/png;base64,${base64ImageBytes}`;
                        break; // Stop after finding the first image
                    }
                }
            } catch (genError) {
                console.error("Error generating image ", genError);
                // Keep the default image URL if generation fails
            }
        }
        
        rawContent = tempDiv.innerHTML;
        articleContent = <div dangerouslySetInnerHTML={{ __html: rawContent }} />;
        
        const textContent = tempDiv.textContent || tempDiv.innerText || '';
        excerpt = textContent.trim().substring(0, 150) + (textContent.length > 150 ? '...' : '');
      } catch (error) {
        console.error("Error processing DOCX:", error);
        articleContent = (
          <>
            <p>There was an error processing the DOCX file: <strong>{file.name}</strong>.</p>
            <p>Please ensure it is a valid .docx file. Placeholder content is shown instead.</p>
          </>
        );
      }
    } else if (file.type === 'application/msword') { // .doc
      articleContent = (
        <>
          <p>Content extraction for the older <strong>.doc</strong> format is not supported in the browser.</p>
          <p>Please save the file as a <strong>.docx</strong> or <strong>.pdf</strong> and try again. Placeholder content is shown for the article titled "{title}".</p>
        </>
      );
    } else {
      articleContent = (
        <>
          <p>This article content was uploaded from the file named: <strong>{file.name}</strong>.</p>
          <p>Content extraction for <strong>{file.type}</strong> files is not supported. Only PDF and DOCX formats are supported. Placeholder content is shown for the article titled "{title}".</p>
        </>
      );
    }

    const newPost: Post = {
      slug: newSlug,
      title,
      category: 'Community',
      excerpt: excerpt,
      imageUrl: imageUrl,
      author: 'Community Contributor',
      content: articleContent,
      rawContent,
      contentType,
    };

    setPosts(prevPosts => {
      const updatedPosts = [newPost, ...prevPosts];
      try {
        const userPosts = updatedPosts.filter(p => p.author === 'Community Contributor');
        // Strip non-serializable content before storing
        const postsToStore = userPosts.map(({ content, ...rest }) => rest);
        localStorage.setItem('userBlogPosts', JSON.stringify(postsToStore));
      } catch (error) {
        console.error("Failed to save posts to localStorage", error);
      }
      return updatedPosts;
    });
  };

  const renderPage = () => {
    const isUserAdmin = currentUser ? adminEmails.includes(currentUser) : false;

    if (page.startsWith('blog-post-')) {
      const post = posts.find(p => p.slug === page);
      if (post) {
        return <BlogPostLayout {...post} currentUser={currentUser} onDelete={handleDeletePost}>{post.content}</BlogPostLayout>;
      }
    }

    switch (page) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} posts={posts} />;
      case 'community':
        return <CommunityPage />;
      case 'apply':
        return <ApplyPage onNavigate={handleNavigate} onSignUp={handleSignUp} />;
      case 'perks':
        return <PerksPage onNavigate={handleNavigate} />;
      case 'faq':
        return <FaqPage />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
      case 'blog':
        return <BlogPage onNavigate={handleNavigate} category={blogCategory} posts={posts} />;
      case 'upload-article':
        if (isUserAdmin) {
          return <UploadArticlePage onAddPost={handleAddPost} onNavigate={handleNavigate} />;
        }
        // Redirect non-admins trying to access the upload page
        return <HomePage onNavigate={handleNavigate} posts={posts} />;
      default:
        return <HomePage onNavigate={handleNavigate} posts={posts} />;
    }
  };

  return (
    <div className="bg-white text-brand-text font-sans flex flex-col min-h-screen">
      <Header onNavigate={handleNavigate} currentUser={currentUser} onLogout={handleLogout} />
      <main className="flex-grow pt-20"> {/* pt-20 accounts for the fixed header height */}
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
