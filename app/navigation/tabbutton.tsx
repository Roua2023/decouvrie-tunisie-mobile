import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { palette } from '../theme/palette';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/Ionicons';

const TabButton = ({ item, onPress, accessibilityState }: any) => {
    const focused = accessibilityState ? accessibilityState.selected : false;
    const viewRef = useRef<any>();

    useEffect(() => {
        if (focused) {
            viewRef.current.animate({ 0: { scale: 0.5, rotate: '0deg' }, 1: { scale: 1.5, rotate: '360deg' } });
        } else {
            viewRef.current.animate({ 0: { scale: 1.5, rotate: '360deg' }, 1: { scale: 1, rotate: '0deg' } });
        }
    }, [focused])

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={1}
            style={[styles.container, { top: 0 }]}>
            <Animatable.View
                ref={viewRef}
                duration={1000}
            >
                {/* Utilisez directement le composant Icon */}
                {/* <Icon type={item?.type} name={focused ? item?.activeIcon : item?.inActiveIcon} color={focused ? palette.primary : palette.lightOrange} /> */}
                <Icon name={focused ? item?.activeIcon : item?.inActiveIcon} color={focused ? palette.primary : palette.lightOrange} />
            </Animatable.View>
        </TouchableOpacity>
    )
}

export default TabButton;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
    }
});
