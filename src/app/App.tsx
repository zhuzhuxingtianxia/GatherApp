/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Platform, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
//   initialWindowMetrics,
// } from "react-native-safe-area-context";

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const PlatformName = Platform.OS;

  return (
    // <SafeAreaProvider initialMetrics={initialWindowMetrics}>
    //   <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Text style={{fontSize: 18, fontWeight: 600}}>
         {`Hello World ${PlatformName}`}
        </Text>
      </View>
    // </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;