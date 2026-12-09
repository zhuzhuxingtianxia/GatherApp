/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Platform, StyleSheet } from 'react-native';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { Provider as ReduxProvider } from 'react-redux';
import CodePush from "@revopush/react-native-code-push";
import { createNavigationContainerRef, NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import React from 'react';
import { store } from '@/redux/store';
import Launch from '../pages/Launch';

console.log('CodePush version:', CodePush);
const codePushOptions = {
  checkFrequency: CodePush.CheckFrequency.MANUAL,
  installMode: CodePush.InstallMode.IMMEDIATE,
  mandatoryInstallMode: CodePush.InstallMode.IMMEDIATE,
  onError: (error: unknown) => {
    console.log('CodePush error:', error);
    // Sentry.captureException(error);
  },
};

export const navigationRef = createNavigationContainerRef();

function App() {
  const PlatformName = Platform.OS;

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <NavigationContainer
        ref={navigationRef}
        onReady={()=>{
            console.log('Navigation container is ready')
        }}
        >
            <ReduxProvider store={store} >
                <GestureHandlerRootView style={styles.container}>
                    <Launch />
                    {/* <View style={styles.container}>
                        <Text style={{fontSize: 18, fontWeight: 600}}>
                        {`Hello World ${PlatformName}`}
                        </Text>
                    </View> */}
                </GestureHandlerRootView>
            </ReduxProvider>
        </NavigationContainer>

    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default CodePush(codePushOptions)(App);