import { Button, View, Text } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Text>My first React app</Text>
      <Text>My first React app</Text>
      <Text>My first React app</Text>
      <Text>My first React app</Text>
      <Button title='Click me' onPress={() => console.log('Button clicked')} />
    </View>
  )
};

export default App;