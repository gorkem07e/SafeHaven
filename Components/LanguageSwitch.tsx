import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/i18n/translations';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'tr', label: 'Türkçe' },
  { code: 'en', label: 'English' },
];

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <View style={styles.container} accessibilityRole="radiogroup">
      {LANGUAGES.map(({ code, label }) => {
        const selected = code === language;
        return (
          <Pressable
            key={code}
            onPress={() => setLanguage(code)}
            style={[styles.option, selected && styles.selectedOption]}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: '#F4F5FC',
    borderRadius: 22,
    padding: 3,
  },
  option: {
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 19,
  },
  selectedOption: {
    backgroundColor: '#bb3a40',
  },
  label: {
    color: '#444',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#F4F5FC',
  },
});
