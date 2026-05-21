import React, { useState } from "react";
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
import { useRecipes } from "../context/RecipeContext";
import { RootStackParamList, Recipe } from "../types";
import ConfirmModal from "../components/ConfirmModal";

type Props = {
  navigation: StackNavigationProp<RootStackParamList, "MyMeals">;
};

export default function MyMealsScreen({ navigation }: Props) {
  const { myRecipes, deleteRecipe } = useRecipes();
  const [deleteTarget, setDeleteTarget] = useState<Recipe | null>(null);

  const handleDelete = () => {
    if (deleteTarget) {
      deleteRecipe(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <View style={styles.recipeCard}>
      <TouchableOpacity
        onPress={() => navigation.navigate("RecipeDetail", { recipe: item })}
      >
        <Image source={{ uri: item.image }} style={styles.recipeImage} />
        <View style={styles.recipeInfo}>
          <Text style={styles.recipeTitle}>{item.title}</Text>
          <View style={styles.recipeMeta}>
            <Text style={styles.recipeMetaText}>⏱ {item.prepTime}</Text>
            <Text style={styles.recipeMetaText}>🔥 {item.calories} cal</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate("EditRecipe", { recipe: item })}
        >
          <Ionicons name="pencil" size={18} color="#4ECDC4" />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => setDeleteTarget(item)}
        >
          <Ionicons name="trash" size={18} color="#FF6B6B" />
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>👨‍🍳 My Meals</Text>
        <TouchableOpacity onPress={() => navigation.navigate("AddRecipe")}>
          <Ionicons name="add-circle" size={28} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      {myRecipes.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📝</Text>
          <Text style={styles.emptyText}>No recipes yet</Text>
          <Text style={styles.emptySubtext}>
            Tap the + button to add your first recipe
          </Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("AddRecipe")}
          >
            <Text style={styles.addButtonText}>Add New Recipe</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={myRecipes}
          renderItem={renderRecipe}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}

      <ConfirmModal
        visible={deleteTarget !== null}
        title="Delete Recipe"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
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
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  listContent: { padding: 15 },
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
  recipeImage: { width: "100%", height: 160 },
  recipeInfo: { padding: 12 },
  recipeTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  recipeMeta: { flexDirection: "row", marginTop: 6, gap: 12 },
  recipeMetaText: { fontSize: 12, color: "#666" },
  actionRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  editButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    gap: 6,
  },
  editText: { color: "#4ECDC4", fontWeight: "600" },
  deleteButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    gap: 6,
    borderLeftWidth: 1,
    borderLeftColor: "#f0f0f0",
  },
  deleteText: { color: "#FF6B6B", fontWeight: "600" },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyIcon: { fontSize: 60, marginBottom: 15 },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  addButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
