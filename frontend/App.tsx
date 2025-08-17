import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, FlatList, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [todos, setTodos] = useState<{id:number, text: string, done: boolean}[]>([]);
  const [text, setText] = useState('');
  return (
    <SafeAreaView>
     
      <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <TextInput
        value={text}
        onChangeText={setText}
      />
      <Button title="Add Task" onPress={() => {
        setTodos([...todos, {id: Math.random(),text,done:false}]);
        setText('');
      }} />
      <StatusBar style="auto" />
      <FlatList
            data={todos}
            keyExtractor={(item)=> item.id.toString()}
            renderItem={({item})=>(
              <Text>{item.text}</Text>
            )}
      />
        
      </View>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
