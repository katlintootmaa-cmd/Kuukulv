import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { CROPS, type Crop, type Method } from './calendar';
import { color, s } from './theme';

const choices = {
  outdoor: { place: 'Avamaa', work: 'Külvamine' },
  indoors: { place: 'Siseruum', work: 'Ettekülv' },
  'greenhouse-sow': { place: 'Kasvuhoone', work: 'Külvamine' },
  'greenhouse-plant': { place: 'Kasvuhoone', work: 'Istutamine' },
  'outdoor-plant': { place: 'Avamaa', work: 'Istutamine' },
} satisfies Record<Method, { place: string; work: string }>;

const builtInIds = new Set(CROPS.map(({ id }) => id));
const cropKey = (crop: Crop) => builtInIds.has(crop.id) ? crop.name : crop.id;

export function CropPicker({ crop, crops, select }: {
  crop: Crop; crops: Crop[]; select: (crop: Crop) => void;
}) {
  const [open, setOpen] = useState<string>();
  const groups = new Map<string, Crop[]>();
  for (const item of crops) {
    const key = cropKey(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }

  const variants = groups.get(cropKey(crop)) ?? [crop];
  const { place, work } = choices[crop.method];
  const places = [...new Set(variants.map(({ method }) => choices[method].place))];
  const works = variants.filter(({ method }) => choices[method].place === place);

  function dropdown(label: string, value: string, options: { id: string; text: string; crop: Crop }[], selectedId: string) {
    const expanded = open === label;
    return <View style={s.stack}>
      <Text style={s.strong}>{label}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${value}`}
        accessibilityState={{ expanded }} onPress={() => setOpen(expanded ? undefined : label)}
        style={[s.button, s.between]}>
        <Text style={s.buttonText}>{value}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={color.text} />
      </Pressable>
      {expanded && <ScrollView nestedScrollEnabled style={{ maxHeight: 220 }} contentContainerStyle={s.stack}>
        {options.map((option) => <Pressable key={option.id} accessibilityRole="button"
          accessibilityState={{ selected: option.id === selectedId }}
          style={[s.button, option.id === selectedId && s.selected]}
          onPress={() => { select(option.crop); setOpen(undefined); }}>
          <Text style={s.buttonText}>{option.text}</Text>
        </Pressable>)}
      </ScrollView>}
    </View>;
  }

  return <View style={s.card}>
    {dropdown('Kultuur', crop.name, [...groups].map(([id, items]) => ({
      id,
      text: builtInIds.has(items[0].id) ? items[0].name : `${items[0].name} (oma kultuur)`,
      crop: items.find(({ method }) => method === crop.method) ?? items[0],
    })), cropKey(crop))}
    {dropdown('Kasvukoht', place, places.map((location) => {
      const available = variants.filter(({ method }) => choices[method].place === location);
      return {
        id: location, text: location,
        crop: available.find(({ method }) => choices[method].work === work) ?? available[0],
      };
    }), place)}
    {dropdown('Töö', work, works.map((item) => ({
      id: item.id, text: choices[item.method].work, crop: item,
    })), crop.id)}
  </View>;
}
