import { useReducer } from "react";
import { create } from "zustand";

const adminStore = create((set, get) => ({
  users: [],

  getUsers: async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("failed to fetch");
      const data = await res.json();
      set({ users: data });
    } catch (error) {
      console.log(error);
    }
  },
}));

export default adminStore;
