/* eslint-disable @typescript-eslint/no-unused-vars */

import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const H5 = (props: any) => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { key } = route.params ?? {};
    const onPress = () => {
        navigation.goBack()
    }

    const onPressAgain = () => {
        navigation.push('auth.PhoneCode');
    }

    return (
        <View style={styles.box}>
            <WebView
                source={{ uri: 'https://www.baidu.com/' }}
                style={styles.webStyle}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    webStyle: {
        flex:1,
        paddingTop: 20, 
    },
    box: {
        flex: 1,
    }
})

export default H5;