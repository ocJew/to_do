import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '../constants/Colors';

export default function ProgressBar({ progress, label }) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
                <Text style={[styles.percentage, { color: colors.tint }]}>{Math.round(progress * 100)}%</Text>
            </View>
            <View style={[styles.background, { backgroundColor: colors.border }]}>
                <View
                    style={[
                        styles.fill,
                        {
                            backgroundColor: colors.tint,
                            width: `${progress * 100}%`
                        }
                    ]}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 8,
    },
    label: {
        fontSize: 18,
        fontWeight: '700',
    },
    percentage: {
        fontSize: 14,
        fontWeight: '600',
    },
    background: {
        height: 10,
        borderRadius: 5,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 5,
    },
});
