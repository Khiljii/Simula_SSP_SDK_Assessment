# @simula/react-sdk

Production-ready native advertising SDK for React web applications.

## Features

✅ **Zero-Flicker Loading** - Ads reserve space before loading, preventing layout shifts
✅ **Smart Caching** - Ads are cached in-memory for instant display on re-scroll
✅ **Accurate Impression Tracking** - Tracks when 50% of ad is visible for 1+ seconds
✅ **Flexible Width Support** - Supports percentages, fixed pixels, and fill container
✅ **Graceful Error Handling** - Never crashes the host app
✅ **TypeScript Support** - Full type safety with TypeScript

## Installation

```bash
npm install @simula/react-sdk
```

or

```bash
yarn add @simula/react-sdk
```

## Quick Start

### 1. Wrap your app with SimulaProvider

```tsx
import React from 'react';
import { SimulaProvider } from '@simula/react-sdk';
import App from './App';

function Root() {
  return (
    <SimulaProvider config={{ apiKey: 'your-api-key-here' }}>
      <App />
    </SimulaProvider>
  );
}

export default Root;
```

### 2. Add NativeBanner components

```tsx
import React from 'react';
import { NativeBanner } from '@simula/react-sdk';

function Feed() {
  const items = [1, 2, 3, 4, 5];

  return (
    <div>
      {items.map((item, index) => (
        <div key={item}>
          <h2>Post {item}</h2>
          <p>Some content here...</p>

          {/* Insert ad after every 2 posts */}
          {index % 2 === 1 && (
            <NativeBanner
              slot="feed"
              position={Math.floor(index / 2)}
              width="100%"
              onError={(error) => console.error('Ad error:', error)}
              onImpression={() => console.log('Ad impression tracked!')}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Feed;
```

## API Reference

### SimulaProvider

Props:

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| config | `{ apiKey: string }` | Yes | Configuration object with API key |
| children | `ReactNode` | Yes | Your application components |

### NativeBanner

Props:

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| slot | `string` | Yes | Ad slot identifier (e.g., "feed", "explore") |
| position | `number` | Yes | Position in feed (0, 1, 2, ...) |
| width | `string \| number` | No | Ad width. Default: "100%" |
| onError | `(error: Error) => void` | No | Callback when ad fails to load |
| onImpression | `() => void` | No | Callback when impression is tracked |

Width options:
- Percentage: `"50%"`, `"100%"`
- Pixels: `300`, `400`
- Fill container: `"100%"`

## How It Works

### Zero-Flicker Loading

1. Container is rendered immediately with reserved height (250px minimum)
2. Loading spinner appears in center
3. Ad is fetched in background
4. When ad loads, spinner fades out and ad content fades in
5. Height adjusts if needed without shifting content below

### Caching System

Ads are cached in memory using the key: `${slot}_${position}`

1. On mount, check cache first
2. If cached: display instantly (no network request)
3. If not cached: fetch from API, then cache response
4. Cache persists for session duration
5. Cache is cleared on app close or session end

### Impression Tracking

Impressions are tracked when:

1. Ad is ≥50% visible on screen
2. AND visible continuously for 1 full second
3. If user scrolls away before 1 second, timer resets
4. Once tracked, never fires again for same ad

Implementation uses Intersection Observer API for efficient visibility detection.

## Error Handling

The SDK handles errors gracefully:

- **API Key Missing**: Container collapses, `onError` called
- **Session Creation Fails**: Container collapses, `onError` called
- **Ad Fetch Fails**: Container collapses, `onError` called
- **Network Timeout**: Container collapses, `onError` called
- **Impression Tracking Fails**: Silent fail, logged to console

The SDK never throws unhandled exceptions that crash the host app.

## Platform Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

Requires Intersection Observer API support (polyfill available for older browsers).

## Testing

Test your integration with the mock app:

```bash
git clone https://github.com/Simula-AI-SDK/react-mock-public
cd react-mock-public
npm install
npm run dev
```

## License

MIT

## Support

For issues and questions, please visit: https://github.com/Simula-AI-SDK/react-sdk
