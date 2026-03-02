import { Client, ID, Query, Databases, Account } from 'appwrite';

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client = new Client()
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
    .setProject(PROJECT_ID);

const databases = new Databases(client);
const account = new Account(client);

const ensureSession = async () => {
    try {
        await account.get();
    } catch (error) {
        if (error.code === 401) { // Unauthorized, no session exists
            await account.createAnonymousSession(); // Create an anonymous session
        }
    }
}

export const updateSearchCount = async (searchTerm,movie) => {
    // 1. use appwrite sdk to check if the search term exists in the database
    try {
        await ensureSession(); // Ensure we have a session before making database calls
        const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.equal('searchTerm', searchTerm),
        ])
        // 2. if it exists, update the count and last searched time
        if (result.documents.length > 0) {
            const doc = result.documents[0];
            await databases.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
                count: doc.count + 1,
            });
        // 3. if it doesn't exist, create a new record with count = 1 and last searched time = now
        } else {
            await databases.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
                searchTerm,
                count: 1,
                movie_id: movie.id,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            });
        }
    } catch (error) {
        console.error('Error updating search count in Appwrite:', error);
    }
}

export const getTrendingMovies = async () => {
    try {
        await ensureSession(); // Ensure we have a session before making database calls
        const result = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
            Query.orderDesc('count'),
            Query.limit(5),
        ]);
        return result.documents;
    } catch (error) {
        console.error('Error fetching trending movies from Appwrite:', error);
        return [];
    }
}