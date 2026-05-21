import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { recipes } from "../data/recipes";
import { useRecipes } from "../context/RecipeContext";
import { RootStackParamList, Recipe } from "../types";

type Props = {
  navigation: StackNavigationProp<RootStackParamList, "Category">;
  route: RouteProp<RootStackParamList, "Category">;
};

export default function CategoryScreen({ route, navigation }: Props) {
  const { category } = route.params;
  const { isFavorite, toggleFavorite } = useRecipes();

  const categoryRecipes = recipes.filter(
    (recipe) => recipe.category === category.name,
  );

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      onPress={() => navigation.navigate("RecipeDetail", { recipe: item })}
    >
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <TouchableOpacity
        style={styles.heartButton}
        onPress={() => toggleFavorite(item.id)}
      >
        <Ionicons
          name={isFavorite(item.id) ? "heart" : "heart-outline"}
          size={22}
          color={isFavorite(item.id) ? "#FF6B6B" : "#fff"}
        />
      </TouchableOpacity>
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle}>{item.title}</Text>
        <View style={styles.recipeMeta}>
          <Text style={styles.recipeMetaText}>⏱ {item.prepTime}</Text>
          <Text style={styles.recipeMetaText}>🔥 {item.calories} cal</Text>
          <Text style={styles.recipeMetaText}>{item.difficulty}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {category.icon} {category.name}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {categoryRecipes.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🍽</Text>
          <Text style={styles.emptyText}>No recipes in this category yet</Text>
        </View>
      ) : (
        <FlatList
          data={categoryRecipes}
          renderItem={renderRecipe}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    paddingTop: 50,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  listContent: {
    padding: 15,
  },
  recipeCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: "hidden",
  },
  recipeImage: {
    width: "100%",
    height: 180,
  },
  heartButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 8,
  },
  recipeInfo: {
    padding: 12,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  recipeMeta: {
    flexDirection: "row",
    marginTop: 6,
    gap: 12,
  },
  recipeMetaText: {
    fontSize: 12,
    color: "#666",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
});
