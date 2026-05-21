import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRecipes } from '../context/RecipeContext';
import Toast from '../components/Toast';

export default function EditRecipeScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { updateMyRecipe } = useRecipes();

  const [title, setTitle] = useState(recipe.title);
  const [image, setImage] = useState(recipe.image);
  const [ingredients, setIngredients] = useState(recipe.ingredients || ['']);
  const [instructions, setInstructions] = useState(recipe.instructions || ['']);
  const [prepTime, setPrepTime] = useState(recipe.prepTime || '');
  const [servings, setServings] = useState(String(recipe.servings || ''));
  const [calories, setCalories] = useState(String(recipe.calories || ''));
  const [difficulty, setDifficulty] = useState(recipe.difficulty || 'Easy');
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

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

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const updateIngredient = (index, value) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const removeIngredient = (index) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const addInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const updateInstruction = (index, value) => {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  };

  const removeInstruction = (index) => {
    if (instructions.length > 1) {
      setInstructions(instructions.filter((_, i) => i !== index));
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a recipe name');
      return;
    }

    const filteredIngredients = ingredients.filter((i) => i.trim());
    const filteredInstructions = instructions.filter((i) => i.trim());

    if (filteredIngredients.length === 0) {
      Alert.alert('Error', 'Please add at least one ingredient');
      return;
    }

    if (filteredInstructions.length === 0) {
      Alert.alert('Error', 'Please add at least one instruction');
      return;
    }

    const updatedRecipe = {
      title: title.trim(),
      image: image || recipe.image,
      ingredients: filteredIngredients,
      instructions: filteredInstructions,
      prepTime: prepTime || '30 min',
      servings: parseInt(servings) || 4,
      calories: parseInt(calories) || 300,
      difficulty: difficulty,
    };

    updateMyRecipe(recipe.id, updatedRecipe);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowToast(true);
    }, 1000);
  };

  const handleToastHide = () => {
    setShowToast(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Recipe</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.form} contentContainerStyle={styles.formContent}>
        <Text style={styles.label}>Recipe Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter recipe name"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Recipe Image</Text>
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.previewImage} />
          ) : (
            <View style={styles.imagePickerContent}>
              <Ionicons name="camera" size={40} color="#999" />
              <Text style={styles.imagePickerText}>Upload Image</Text>
            </View>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Ingredients</Text>
        {ingredients.map((ingredient, index) => (
          <View key={index} style={styles.listItemRow}>
            <TextInput
              style={styles.listInput}
              placeholder={`Ingredient ${index + 1}`}
              value={ingredient}
              onChangeText={(value) => updateIngredient(index, value)}
            />
            <TouchableOpacity onPress={() => removeIngredient(index)}>
              <Ionicons name="close-circle" size={24} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addItemButton} onPress={addIngredient}>
          <Ionicons name="add" size={20} color="#4ECDC4" />
          <Text style={styles.addItemText}>Add Ingredient</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Step-by-Step Instructions</Text>
        {instructions.map((instruction, index) => (
          <View key={index} style={styles.listItemRow}>
            <Text style={styles.stepLabel}>Step {index + 1}:</Text>
            <TextInput
              style={styles.listInput}
              placeholder={`Step ${index + 1}`}
              value={instruction}
              onChangeText={(value) => updateInstruction(index, value)}
              multiline
            />
            <TouchableOpacity onPress={() => removeInstruction(index)}>
              <Ionicons name="close-circle" size={24} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addItemButton} onPress={addInstruction}>
          <Ionicons name="add" size={20} color="#4ECDC4" />
          <Text style={styles.addItemText}>Add Step</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Prep Time</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 30 min"
          value={prepTime}
          onChangeText={setPrepTime}
        />

        <Text style={styles.label}>Servings</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 4"
          value={servings}
          onChangeText={setServings}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Calories</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 350"
          value={calories}
          onChangeText={setCalories}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Difficulty</Text>
        <View style={styles.difficultyRow}>
          {['Easy', 'Medium', 'Hard'].map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.difficultyButton,
                difficulty === level && styles.difficultyButtonActive,
              ]}
              onPress={() => setDifficulty(level)}
            >
              <Text
                style={[
                  styles.difficultyText,
                  difficulty === level && styles.difficultyTextActive,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.saveButton, loading && styles.saveButtonDisabled]} onPress={handleSave} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Ionicons name="checkmark-circle" size={24} color="#fff" />
          )}
          <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Save Changes'}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Toast
        visible={showToast}
        message="Recipe updated successfully!"
        type="success"
        onHide={handleToastHide}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  form: {
    flex: 1,
  },
  formContent: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  imagePicker: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  imagePickerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  imagePickerText: {
    marginTop: 8,
    color: '#999',
    fontSize: 14,
  },
  previewImage: {
    width: '100%',
    height: 180,
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  listInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF6B35',
    width: 50,
  },
  addItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  addItemText: {
    color: '#4ECDC4',
    fontWeight: '600',
    marginLeft: 4,
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: 10,
  },
  difficultyButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  difficultyButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  difficultyText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  difficultyTextActive: {
    color: '#fff',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
