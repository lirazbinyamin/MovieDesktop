# MovieDesktop 🎬

A movie discovery web app that lets you search for films and tracks what movies are trending based on real user searches.

## Features

- **Search movies** — live search powered by the TMDb API with debounce to avoid excessive requests
- **Browse popular movies** — displays top popular movies by default
- **Trending movies** — shows the 5 most searched movies by all users, tracked via Appwrite
- **Movie cards** — displays poster, rating, language, and release year for each result

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| Movie Data | [TMDb API](https://www.themoviedb.org/documentation/api) |
| Backend / DB | [Appwrite Cloud](https://appwrite.io) |

## Getting Started

### Prerequisites

- Node.js 18+
- A [TMDb API](https://www.themoviedb.org/settings/api) account (free)
- An [Appwrite Cloud](https://cloud.appwrite.io) project with a database and collection

### Appwrite Setup

1. Create a project in Appwrite Cloud
2. Add `localhost` as a **Web Platform** (Overview → Platforms → Add Platform → Web)
3. Create a **Database** and a **Collection** with the following attributes:

| Attribute | Type | Required |
|-----------|------|----------|
| `searchTerm` | String | Yes |
| `count` | Integer | Yes |
| `movie_id` | Integer | Yes |
| `poster_url` | String | Yes |

4. Set collection **Permissions**: grant `Any` role `read`, `create`, and `update` access
5. Enable **Anonymous** authentication (Auth → Settings → Anonymous)

### Installation

```bash
git clone https://github.com/your-username/MovieDesktop.git
cd MovieDesktop
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_bearer_token

VITE_APPWRITE_ENDPOINT=https://sfo.cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
```

> The TMDb API key is a Bearer token found in your TMDb account under API → API Read Access Token.

### Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## How Trending Works

Every time a user searches for a movie, the app records the search term and the top result in Appwrite. The trending section displays the 5 most searched movies across all users, ordered by search count — so it reflects what people are actually looking for.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
