import React from 'react';
import {
    View,
    StyleSheet,
    Image,
    ImageSourcePropType,
    Pressable,
    Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DiceCounterProps {
    imageSource: ImageSourcePropType;
    diceName: string;
    currentCount: number;
    onIncrement: () => void;
    onDecrement: () => void;
}

const DiceCounter = ({
    diceName,
    imageSource,
    currentCount,
    onIncrement,
    onDecrement,
}: DiceCounterProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.buttonWrapperLeft}>
                <Pressable
                    onPress={onDecrement}
                    android_ripple={{ color: '#ff6b6b40' }}
                    style={styles.button}
                >
                    <Ionicons name="remove" size={24} color="#ff6b6b" />
                </Pressable>
            </View>
            <View style={styles.centerContent}>
                <Text style={styles.diceNameText}>{diceName}</Text>
                <View style={styles.diceInfoRow}>
                    <View style={styles.diceInfoItem}>
                        <Image
                            source={imageSource}
                            style={styles.diceImage}
                            resizeMode="contain"
                        />
                    </View>
                    <View style={styles.diceInfoItem}>
                        <Text style={styles.countText}>{currentCount}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.buttonWrapperRight}>
                <Pressable
                    onPress={onIncrement}
                    android_ripple={{ color: '#4ecdc440' }}
                    style={styles.button}
                >
                    <Ionicons name="add" size={24} color="#4ecdc4" />
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        borderWidth: 2,
        borderColor: '#e9ecef',
        borderRadius: 12,
        width: '100%',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },

    buttonWrapperLeft: {
        flexDirection: 'row',
        alignSelf: 'stretch',
        overflow: 'hidden',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    buttonWrapperRight: {
        flexDirection: 'row',
        alignSelf: 'stretch',
        overflow: 'hidden',
        borderTopRightRadius: 12,
        borderBottomRightRadius: 12,
    },
    button: {
        width: 80,
        padding: 8,
        alignSelf: 'stretch',
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#f1f3f4',
    },

    centerContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        paddingBottom: 5,
    },
    diceInfoRow: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-evenly',
    },
    diceInfoItem: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },

    diceImage: {
        width: 32,
        height: 32,
    },
    diceNameText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#495057',
        marginBottom: 2,
    },
    countText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#6f42c1',
        textShadowColor: '#6f42c140',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});

export default DiceCounter;
