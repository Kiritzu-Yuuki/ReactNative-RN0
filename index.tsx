// Punto 2
import React, { useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  SectionList,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableHighlight,
  View,
} from "react-native";

const DATA = [
  { key: "1", title: "Elemento 1" },
  { key: "2", title: "Elemento 2" },
  { key: "3", title: "Elemento 3" },
];

const SECTIONS = [
  { title: "Categoría A", data: ["A1", "A2", "A3"] },
  { title: "Categoría B", data: ["B1", "B2"] },
];

export default function App() {
  const [text, setText] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ padding: 10 }}>
        <Text style={styles.title}>📖 Guía de Componentes Nativos</Text>

        {/* View */}
        <Card title="View" description="Contenedor genérico para organizar la UI">
          <View style={styles.demoBox}>
            <Text>Este es un View con fondo gris</Text>
          </View>
        </Card>

        {/* Text */}
        <Card title="Text" description="Muestra texto en pantalla">
          <Text style={styles.demoText}>Hola desde Text 👋</Text>
        </Card>

        {/* Image */}
        <Card title="Image" description="Muestra imágenes locales o remotas">
          <Image
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
            style={{ width: 60, height: 60 }}
          />
        </Card>

        {/* TextInput */}
        <Card title="TextInput" description="Entrada de texto editable">
          <TextInput
            style={styles.input}
            placeholder="Escribe algo..."
            value={text}
            onChangeText={setText}
          />
        </Card>

        {/* Button */}
        <Card title="Button" description="Botón básico con acción">
          <Button title="Abrir Modal" onPress={() => setModalVisible(true)} />
        </Card>

        {/* Pressable */}
        <Card title="Pressable" description="Botón con feedback personalizado">
          <Pressable style={styles.button} onPress={() => alert("Pressable!")}>
            <Text>Presioname</Text>
          </Pressable>
        </Card>

        {/* TouchableOpacity */}
        <Card
          title="TouchableOpacity"
          description="Botón que baja opacidad al presionar"
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => alert("TouchableOpacity!")}
          >
            <Text>Presioname</Text>
          </TouchableOpacity>
        </Card>

        {/* TouchableHighlight */}
        <Card
          title="TouchableHighlight"
          description="Botón que resalta con color al presionar"
        >
          <TouchableHighlight
            style={styles.button}
            underlayColor="lightblue"
            onPress={() => alert("TouchableHighlight!")}
          >
            <Text>Presioname</Text>
          </TouchableHighlight>
        </Card>

        {/* Switch */}
        <Card title="Switch" description="Interruptor on/off">
          <Switch value={enabled} onValueChange={setEnabled} />
        </Card>

        {/* ActivityIndicator */}
        <Card title="ActivityIndicator" description="Indicador de carga">
          <ActivityIndicator size="large" color="blue" />
        </Card>

        {/* FlatList */}
        <Card
          title="FlatList"
          description="Lista optimizada para muchos elementos"
        >
          <FlatList
            data={DATA}
            renderItem={({ item }) => <Text>{item.title}</Text>}
            keyExtractor={(item) => item.key}
          />
        </Card>

        {/* SectionList */}
        <Card title="SectionList" description="Lista agrupada en secciones">
          <SectionList
            sections={SECTIONS}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => <Text>{item}</Text>}
            renderSectionHeader={({ section: { title } }) => (
              <Text style={styles.section}>{title}</Text>
            )}
          />
        </Card>

        {/* KeyboardAvoidingView */}
        <Card
          title="KeyboardAvoidingView"
          description="Mueve la UI para no tapar inputs con el teclado"
        >
          <KeyboardAvoidingView behavior="padding">
            <TextInput placeholder="Input seguro" style={styles.input} />
          </KeyboardAvoidingView>
        </Card>

        {/* Modal */}
        <Card title="Modal" description="Ventana emergente sobre la interfaz">
          <Modal visible={modalVisible} transparent animationType="slide">
            <View style={styles.modal}>
              <Text style={styles.demoText}>Soy un Modal 👀</Text>
              <Button title="Cerrar" onPress={() => setModalVisible(false)} />
            </View>
          </Modal>
          <Text>El modal se abre con el botón de arriba</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

type CardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

function Card({ title, description, children }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
      <View style={{ marginTop: 10 }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", margin: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold" },
  cardDesc: { fontSize: 14, color: "#555", marginTop: 2 },
  demoBox: {
    backgroundColor: "#ddd",
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
  },
  demoText: { fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 8,
    marginTop: 5,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  section: { fontSize: 16, fontWeight: "bold", marginTop: 10 },
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
});
