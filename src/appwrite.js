import { Client, Databases, ID, Query } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;

const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject(PROJECT_ID);
const database = new Databases(client);

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.equal("searchTerm", searchTerm),
    ]);
    if (result.documents.length > 0) {
      const row = result.documents[0];
      await database.updateDocument(DATABASE_ID, TABLE_ID, row.$id, {
        count: row.count + 1,
      });
      return;
    }
    await database.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
      searchTerm,
      count: 1,
      movie_id: movie.id,
      poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      title: movie.title || movie.name,
    });
  } catch (err) {
    console.error("appwrite error:", err);
  }
};

export const getTrendingMovies = async () => {
  try {
    const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.limit(10),
      Query.orderDesc("count"),
    ]);
    return result.documents || [];
  } catch (err) {
    console.error("getTrendingMovies error:", err);
    return [];
  }
};
