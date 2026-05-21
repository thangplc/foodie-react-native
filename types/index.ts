export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  servings: number;
  calories: number;
  difficulty: string;
}

export type RootStackParamList = {
  Home: undefined;
  RecipeDetail: { recipe: Recipe };
  Category: { category: Category };
  Favorites: undefined;
  MyMeals: undefined;
  AddRecipe: undefined;
  EditRecipe: { recipe: Recipe };
};
