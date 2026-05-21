import React, {
  createContext,
  useState,
  useContext,
  useMemo,
  ReactNode,
} from "react";
import { recipes as initialRecipes } from "../data/recipes";
import { Recipe } from "../types";

interface RecipeContextType {
  favorites: string[];
  myRecipes: Recipe[];
  toggleFavorite: (recipeId: string) => void;
  isFavorite: (recipeId: string) => boolean;
  getFavoriteRecipes: () => Recipe[];
  addMyRecipe: (recipe: Omit<Recipe, "id">) => Recipe;
  updateMyRecipe: (recipeId: string, updatedRecipe: Partial<Recipe>) => void;
  deleteMyRecipe: (recipeId: string) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export const RecipeProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [myRecipes, setMyRecipes] = useState<Recipe[]>([]);

  const toggleFavorite = (recipeId: string) => {
    setFavorites((prev) => {
      if (prev.includes(recipeId)) {
        return prev.filter((id) => id !== recipeId);
      }
      return [...prev, recipeId];
    });
  };

  const isFavorite = (recipeId: string): boolean => {
    return favorites.includes(recipeId);
  };

  const getFavoriteRecipes = (): Recipe[] => {
    const allRecipes = [...initialRecipes, ...myRecipes];
    return allRecipes.filter((recipe) => favorites.includes(recipe.id));
  };

  const addMyRecipe = (recipe: Omit<Recipe, "id">): Recipe => {
    const newRecipe: Recipe = {
      ...recipe,
      id: "my_" + Date.now().toString(),
    };
    setMyRecipes((prev) => [...prev, newRecipe]);
    return newRecipe;
  };

  const updateMyRecipe = (recipeId: string, updatedRecipe: Partial<Recipe>) => {
    setMyRecipes((prev) =>
      prev.map((recipe) =>
        recipe.id === recipeId ? { ...recipe, ...updatedRecipe } : recipe,
      ),
    );
  };

  const deleteMyRecipe = (recipeId: string) => {
    setMyRecipes((prev) => prev.filter((recipe) => recipe.id !== recipeId));
    setFavorites((prev) => prev.filter((id) => id !== recipeId));
  };

  const value = useMemo(
    () => ({
      favorites,
      myRecipes,
      toggleFavorite,
      isFavorite,
      getFavoriteRecipes,
      addMyRecipe,
      updateMyRecipe,
      deleteMyRecipe,
    }),
    [favorites, myRecipes],
  );

  return (
    <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>
  );
};

export const useRecipes = (): RecipeContextType => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error("useRecipes must be used within a RecipeProvider");
  }
  return context;
};
