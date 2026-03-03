import React, { useEffect, useState } from 'react';
import { View, StyleSheet, useColorScheme, Text, SafeAreaView } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../constants/Colors';

// Configuração opcional para PT-BR
LocaleConfig.locales['pt-br'] = {
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  monthNamesShort: ['Jan.', 'Fev.', 'Mar.', 'Abr.', 'Mai.', 'Jun.', 'Jul.', 'Ago.', 'Set.', 'Out.', 'Nov.', 'Dez.'],
  dayNames: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  dayNamesShort: ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'],
  today: 'Hoje'
};
LocaleConfig.defaultLocale = 'pt-br';

export default function CalendarScreen() {
  const [markedDates, setMarkedDates] = useState({});
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  useEffect(() => {
    loadCalendar();
  }, []);

  const loadCalendar = async () => {
    const stored = await AsyncStorage.getItem('progress');
    if (stored) {
      const parsed = JSON.parse(stored);
      const marks = {};
      Object.keys(parsed).forEach(date => {
        const { completedTasks, totalTasks } = parsed[date];
        let selectedColor = colors.danger; // nada feito
        if (completedTasks.length > 0 && completedTasks.length < totalTasks) {
          selectedColor = colors.warning; // parcial
        }
        if (completedTasks.length === totalTasks && totalTasks > 0) {
          selectedColor = colors.success; // tudo feito
        }
        marks[date] = {
          selected: true,
          selectedColor,
          selectedTextColor: 'white',
        };
      });
      setMarkedDates(marks);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.card}>
        <Calendar
          markedDates={markedDates}
          theme={{
            calendarBackground: colors.card,
            textSectionTitleColor: colors.subtext,
            selectedDayBackgroundColor: colors.tint,
            selectedDayTextColor: '#ffffff',
            todayTextColor: colors.tint,
            dayTextColor: colors.text,
            textDisabledColor: colors.border,
            dotColor: colors.tint,
            selectedDotColor: '#ffffff',
            arrowColor: colors.tint,
            monthTextColor: colors.text,
            indicatorColor: colors.tint,
            textDayFontWeight: '500',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '600',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 13,
            'stylesheet.calendar.main': {
              container: {
                paddingLeft: 5,
                paddingRight: 5,
                backgroundColor: colors.card,
                borderRadius: 20,
              }
            }
          }}
          style={styles.calendar}
        />
      </View>

      <View style={styles.legend}>
        <Text style={[styles.legendTitle, { color: colors.text }]}>Legenda</Text>
        <View style={styles.legendRow}>
          <LegendItem color={colors.success} label="Concluído" textStyle={{ color: colors.subtext }} />
          <LegendItem color={colors.warning} label="Parcial" textStyle={{ color: colors.subtext }} />
          <LegendItem color={colors.danger} label="Pendente" textStyle={{ color: colors.subtext }} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const LegendItem = ({ color, label, textStyle }) => (
  <View style={styles.legendItem}>
    <View style={[styles.dot, { backgroundColor: color }]} />
    <Text style={[styles.legendLabel, textStyle]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    marginBottom: 20,
  },
  calendar: {
    borderRadius: 24,
  },
  legend: {
    padding: 20,
    backgroundColor: 'transparent',
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
});

