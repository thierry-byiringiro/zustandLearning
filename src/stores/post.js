import { create } from "zustand";
import { persist } from "zustand/middleware";
const usePostStore = create(
  persist(
    (set, get) => ({
      posts: [],
      error: "",
      isLoading: false,
      getPosts: async () => {
        try {
          set({ isLoading: true, error: null });

          const res = await fetch("https://jsonplaceholder.typicode.com/posts");

          if (!res.ok) throw new Error("Failed to fetch posts");

          const data = await res.json();

          set({ posts: data, isLoading: false });
        } catch (err) {
          set({ error: err.message ,isLoading : false});
        }
      },
      getPost : (id) => get().posts?.find((el) => el.id === id), 
    }),
    { name: "post-data" },
  ),
);

export default usePostStore;
