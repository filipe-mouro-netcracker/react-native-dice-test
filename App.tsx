import { useState } from 'react';
import {
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import DiceCounter from './components/DiceCounter';

export default function App() {
    // Map<NumberOfDiceSides, quantityOfSaidDice>
    const [selectedDices, setSelectedDices] = useState<Map<number, number>>(
        new Map()
    );
    const [results, setResults] = useState<number[]>([]);

    const addResult = (value: number) => {
        setResults(prev => [...prev, value]);
    };

    const getRandomIntInclusive = (min: number, max: number) => {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    const incrementDice = (sides: number) => {
        setSelectedDices(prev => {
            const newMap = new Map(prev);
            newMap.set(sides, (newMap.get(sides) || 0) + 1);
            return newMap;
        });
    };

    const decrementDice = (sides: number) => {
        setSelectedDices(prev => {
            const newMap = new Map(prev);
            const currentCount = newMap.get(sides) || 0;
            if (currentCount > 1) {
                newMap.set(sides, currentCount - 1);
            } else {
                newMap.delete(sides);
            }
            return newMap;
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                <View style={styles.DiceCounterContainer}>
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d4.png')}
                        diceName="d4"
                        onIncrement={() => incrementDice(4)}
                        onDecrement={() => decrementDice(4)}
                        currentCount={selectedDices.get(4) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d6.png')}
                        diceName="d6"
                        onIncrement={() => incrementDice(6)}
                        onDecrement={() => decrementDice(6)}
                        currentCount={selectedDices.get(6) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d8.png')}
                        diceName="d8"
                        onIncrement={() => incrementDice(8)}
                        onDecrement={() => decrementDice(8)}
                        currentCount={selectedDices.get(8) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d10.png')}
                        diceName="d10"
                        onIncrement={() => incrementDice(10)}
                        onDecrement={() => decrementDice(10)}
                        currentCount={selectedDices.get(10) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d12.png')}
                        diceName="d12"
                        onIncrement={() => incrementDice(12)}
                        onDecrement={() => decrementDice(12)}
                        currentCount={selectedDices.get(12) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d20.png')}
                        diceName="d20"
                        onIncrement={() => incrementDice(20)}
                        onDecrement={() => decrementDice(20)}
                        currentCount={selectedDices.get(20) || 0}
                    />
                    <DiceCounter
                        imageSource={require('./assets/dice/dice-d10.png')}
                        diceName="d100"
                        onIncrement={() => incrementDice(100)}
                        onDecrement={() => decrementDice(100)}
                        currentCount={selectedDices.get(100) || 0}
                    />
                </View>
                <TextInput
                    placeholder="Add custom dice sides"
                    keyboardType="numeric"
                    onSubmitEditing={e => {
                        const sides = parseInt(e.nativeEvent.text, 10);
                        if (!isNaN(sides) && sides > 0) {
                            incrementDice(sides);
                        }
                    }}
                />
                <Button
                    title="clear dices"
                    onPress={() => setSelectedDices(new Map())}
                />
                {Array.from(selectedDices.entries()).map(([sides, count]) => (
                    <Text key={sides}>
                        d{sides} x {count}
                    </Text>
                ))}
                <Button
                    title="Roll Dices"
                    onPress={() => {
                        const result = Array.from(
                            selectedDices.entries()
                        ).reduce(
                            (sum, [sides, count]) =>
                                sum +
                                Array.from({ length: count }, () =>
                                    getRandomIntInclusive(1, sides)
                                ).reduce((a, b) => a + b, 0),
                            0
                        );
                        addResult(result);
                    }}
                />
                <Button title="Clear Results" onPress={() => setResults([])} />
                <Text>Results:</Text>
                {results.map((result, index) => (
                    <Text key={index}>
                        Result {index + 1}: {result}
                    </Text>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    DiceCounterContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 16,
        padding: 16,
        marginBottom: 20,
    },
});
