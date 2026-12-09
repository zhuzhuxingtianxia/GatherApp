/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const Tags = ['周五不上班', '设备面临换代', '喜欢喝茶', '喜欢钓鱼'];

const FindHome = ()=> {
    const [tagVisble, setTagVisble] = React.useState(false);
    const [tags, setTags] = React.useState(Tags);
    return (
        <View style={styles.container}>
            <View style={styles.center}>
                <TouchableOpacity onPress={()=>setTagVisble(true)}>
                    <Text>Find</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default FindHome;
