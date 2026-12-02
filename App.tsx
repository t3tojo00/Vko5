
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Button } from 'react-native';
import { TextInput } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';
import { useState } from 'react';
import { reducerT } from './Hooks/reducerTest';
export default function App() {
  const [input,setInput] =useState('');
  const {items,addItem,delItem} = reducerT();
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        <Text style={styles.title}>Test list</Text>
        <View>
          <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Add text"
          >
          </TextInput>
          <Button title="add" onPress={() => addItem(input)}/>
        </View>
        <SwipeListView
        disableRightSwipe
        rightOpenValue={-100}
        stopRightSwipe={-150}
        data={items}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
            <View style={styles.rowFront} >
              <Text>{item.name}</Text>
            </View>
        )}
        renderHiddenItem={({item})=>(
        <View style={styles.rowBack}>
          <Button
          title="Delete"
          color="#d11a2a"
          onPress={()=> delItem(item.id)
                   }
          ></Button>
        </View>
        )
        }
        >
        </SwipeListView>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop:60,
    paddingHorizontal:16,

  },
  rowBack: {
  alignItems: 'center',
  flex: 1,
  flexDirection: 'row',
  justifyContent: 'flex-end', // Kohdistaa napit oikeaan reunaan
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  rowFront: {
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },
  input:{
    borderWidth:1,
    borderRadius:2,
  }
});
