import { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { globalStyles } from "../../../styles/globalStyles";

export function TransactionsScreen() {
  const [search, setSearch] = useState("");

  return (
    <SafeAreaView style={globalStyles.containerInitial}>
      <ScrollView
        style={globalStyles.scrollView}
        contentContainerStyle={globalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={globalStyles.headerRow}>
          <View style={globalStyles.content}>
            <Text style={[globalStyles.textBold, globalStyles.rowText]}>Transações</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar transações..."
            placeholderTextColor="#888888"
            value={search}
            onChangeText={setSearch}
            clearButtonMode="while-editing" // limpar nativo ios
          />
        </View>

        <View style={{top: 50}}>
           <TouchableOpacity>
            <Text>Teste</Text>
            </TouchableOpacity> 
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    marginVertical: 12,
  },
  searchInput: {
    top: 25,
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#000000",
    borderWidth: 1,
    borderColor: "#1B88DF",
    bottom: 50,
  },
});
