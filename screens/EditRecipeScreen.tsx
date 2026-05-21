import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { useRecipes } from "../context/RecipeContext";
import { RootStackParamList } from "../types";
import { categories } from "../data/recipes";
import Toast from "../components/Toast";

type Props = {
  navigation: StackNavigationProp<RootStackParamList, "EditRecipe">;
  route: RouteProp<RootStackParamList, "EditRecipe">;
};

export default function EditRecipeScreen({ navigation, route }: Props) {
  const { recipe } = route.params;
  const { editRecipe } = useRecipes();
  const [title, setTitle] = useState(recipe.title);
  const [selectedCategory, setSelectedCategory] = useState(recipe.category);
  const [image, setImage] = useState(recipe.image);
  const [ingredients, setIngredients] = useState(
    recipe.ingredients?.join("\n") || "",
  );
  const [instructions, setInstructions] = useState(
    recipe.instructions?.join("\n") || "",
  );
  const [prepTime, setPrepTime] = useState(recipe.prepTime);
  const [servings, setServings] = useState(recipe.servings);
  const [calories, setCalories] = useState(recipe.calories);
  const [difficulty, setDifficulty] = useState(recipe.difficulty);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success" as "success" | "error",
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      setToast({
        visible: true,
        message: "Please enter a recipe name",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      editRecipe(recipe.id, {
        title: title.trim(),
        category: selectedCategory,
        image,
        ingredients: ingredients.split("\n").filter((i) => i.trim()),
        instructions: instructions.split("\n").filter((i) => i.trim()),
        prepTime: prepTime || "30 min",
        servings: servings || "4",
        calories: calories || "300",
        difficulty,
      });
      setLoading(false);
      setToast({
        visible: true,
        message: "Recipe updated successfully!",
        type: "success",
      });
      setTimeout(() => navigation.navigate("MyMeals"), 1500);
    }, 800);
  };

  return (
    <View style={styles.wrapper}>
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onHide={() => setToast({ ...toast, visible: false })}
      />
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Recipe</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.form}>
          <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
            {image ? (
              <Image source={{ uri: image }} style={styles.pickedImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera" size={40} color="#999" />
                <Text style={styles.imageText}>Change Photo</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.label}>Recipe Name *</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter recipe name"
          />

          <Text style={styles.label}>Category</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === cat.name && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(cat.name)}
              >
                <Text style={styles.categoryChipIcon}>{cat.icon}</Text>
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === cat.name &&
                      styles.categoryChipTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Ingredients (one per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={ingredients}
            onChangeText={setIngredients}
            placeholder="e.g. 2 cups flour&#10;1 tsp salt"
            multiline
            numberOfLines={4}
          />

          <Text style={styles.label}>Instructions (one step per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={instructions}
            onChangeText={setInstructions}
            placeholder="e.g. Preheat oven to 350°F&#10;Mix dry ingredients"
            multiline
            numberOfLines={4}
          />

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Prep Time</Text>
              <TextInput
                style={styles.input}
                value={prepTime}
                onChangeText={setPrepTime}
                placeholder="e.g. 30 min"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Servings</Text>
              <TextInput
                style={styles.input}
                value={servings}
                onChangeText={setServings}
                placeholder="e.g. 4"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Calories</Text>
              <TextInput
                style={styles.input}
                value={calories}
                onChangeText={setCalories}
                placeholder="e.g. 300"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Difficulty</Text>
              <View style={styles.difficultyRow}>
                {["Easy", "Medium", "Hard"].map((d) => (
                  <TouchableOpacity
                    key={d}
                    style={[
                      styles.difficultyChip,
                      difficulty === d && styles.difficultyChipActive,
                    ]}
                    onPress={() => setDifficulty(d)}
                  >
                    <Text
                      style={[
                        styles.difficultyText,
                        difficulty === d && styles.difficultyTextActive,
                      ]}
                    >
                      {d}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.saveButtonText}>Update Recipe</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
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
  form: { padding: 20 },
  imagePicker: {
    width: "100%",
    height: 180,
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#f0f0f0",
  },
  pickedImage: { width: "100%", height: "100%" },
  imagePlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ddd",
    borderStyle: "dashed",
    borderRadius: 15,
  },
  imageText: { marginTop: 8, color: "#999", fontSize: 14 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#eee",
  },
  multiline: {
    height: 100,
    textAlignVertical: "top",
  },
  categoryScroll: { marginVertical: 8 },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginRight: 8,
  },
  categoryChipActive: { backgroundColor: "#FF6B35" },
  categoryChipIcon: { fontSize: 16, marginRight: 5 },
  categoryChipText: { fontSize: 13, color: "#666" },
  categoryChipTextActive: { color: "#fff", fontWeight: "600" },
  row: { flexDirection: "row", gap: 12 },
  halfInput: { flex: 1 },
  difficultyRow: { flexDirection: "row", gap: 6, marginTop: 6 },
  difficultyChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: "#f0f0f0",
  },
  difficultyChipActive: { backgroundColor: "#FF6B35" },
  difficultyText: { fontSize: 12, color: "#666" },
  difficultyTextActive: { color: "#fff", fontWeight: "600" },
  saveButton: {
    backgroundColor: "#FF6B35",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  saveButtonDisabled: { opacity: 0.7 },
  saveButtonText: { color: "#fff", fontSize: 17, fontWeight: "bold" },
});
