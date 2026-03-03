import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, useColorScheme } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function TaskItem({ item, completed, onToggle, onDelete }) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            style={[
                styles.container,
                { backgroundColor: colors.card, borderColor: colors.border },
                completed && styles.completedContainer
            ]}
            onPress={() => onToggle(item.id)}
            onLongPress={() => onDelete(item.id)}
        >
            <View style={[
                styles.checkbox,
                { borderColor: colors.tint },
                completed && { backgroundColor: colors.success, borderColor: colors.success }
            ]}>
                {completed && <Ionicons name="checkmark" size={16} color="white" />}
            </View>

            <Text style={[
                styles.text,
                { color: colors.text },
                completed && [styles.completedText, { color: colors.subtext }]
            ]}>
                {item.title}
            </Text>

            <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    completedContainer: {
        opacity: 0.8,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    text: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
    },
    completedText: {
        textDecorationLine: 'line-through',
    },
    deleteBtn: {
        padding: 4,
    }
});
