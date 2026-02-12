import React from 'react';
import { SimulaProvider, NativeBanner } from '@simula/react-sdk';

/**
 * Example Integration for React SDK
 *
 * This example demonstrates how to integrate the Simula SDK into your React app
 */

function App() {
  return (
    <SimulaProvider config={{ apiKey: 'your-api-key-here' }}>
      <Feed />
    </SimulaProvider>
  );
}

function Feed() {
  const posts = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `Post ${i + 1}`,
    content: 'This is some sample content for the post.',
  }));

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>My Feed App</h1>

      {posts.map((post, index) => (
        <div key={post.id} style={styles.postContainer}>
          {/* Post Content */}
          <div style={styles.post}>
            <h2 style={styles.postTitle}>{post.title}</h2>
            <p style={styles.postContent}>{post.content}</p>
          </div>

          {/* Insert ad after every 2 posts */}
          {index % 2 === 1 && (
            <div style={styles.adContainer}>
              <NativeBanner
                slot="feed"
                position={Math.floor(index / 2)}
                width="100%"
                onError={(error) => {
                  console.error('Ad failed to load:', error);
                }}
                onImpression={() => {
                  console.log('Ad impression tracked!');
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '30px',
  },
  postContainer: {
    marginBottom: '30px',
  },
  post: {
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  postTitle: {
    margin: '0 0 10px 0',
    fontSize: '20px',
  },
  postContent: {
    margin: '0',
    lineHeight: '1.5',
  },
  adContainer: {
    marginTop: '20px',
  },
};

export default App;

/**
 * Alternative: Multiple ad slots
 */

function MultiSlotExample() {
  return (
    <SimulaProvider config={{ apiKey: 'your-api-key-here' }}>
      <div>
        {/* Hero section */}
        <div style={styles.section}>
          <h2>Featured Content</h2>
          <p>Some featured content here...</p>
        </div>

        {/* Hero ad slot */}
        <div style={styles.section}>
          <NativeBanner
            slot="hero"
            position={0}
            width="100%"
          />
        </div>

        {/* Feed section */}
        <div style={styles.section}>
          <h2>Latest Posts</h2>
          <Feed />
        </div>

        {/* Sidebar ad slot */}
        <div style={styles.sidebar}>
          <NativeBanner
            slot="sidebar"
            position={0}
            width={300}
          />
        </div>
      </div>
    </SimulaProvider>
  );
}

/**
 * Alternative: Custom error handling
 */

function CustomErrorHandling() {
  const [adErrors, setAdErrors] = React.useState<{[key: string]: string}>({});

  const handleError = (slot: string, position: number, error: Error) => {
    const key = `${slot}_${position}`;
    setAdErrors(prev => ({
      ...prev,
      [key]: error.message,
    }));
  };

  return (
    <SimulaProvider config={{ apiKey: 'your-api-key-here' }}>
      <div style={styles.container}>
        <NativeBanner
          slot="feed"
          position={0}
          width="100%"
          onError={(error) => handleError('feed', 0, error)}
        />

        {adErrors['feed_0'] && (
          <div style={styles.errorMessage}>
            Ad failed to load: {adErrors['feed_0']}
          </div>
        )}
      </div>
    </SimulaProvider>
  );
}

const stylesExtended = {
  ...styles,
  section: {
    marginBottom: '40px',
  },
  sidebar: {
    position: 'fixed' as const,
    right: '20px',
    top: '100px',
  },
  errorMessage: {
    padding: '10px',
    backgroundColor: '#fee',
    border: '1px solid #f00',
    borderRadius: '4px',
    marginTop: '10px',
  },
};
