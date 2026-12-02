import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { CROPS, METHOD, type Crop, type Method } from './calendar';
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
const cropName = (crop: Crop) => builtInIds.has(crop.id) ? crop.name : `${crop.name} (oma kultuur)`;
const alphabetical = new Intl.Collator('et');

export const allCropFilters = { culture: '', place: '', work: '' };
export type CropFilters = typeof allCropFilters;

export function matchesCropFilters(crop: Crop, { culture, place, work }: CropFilters) {
  const choice = choices[crop.method];
  return (!culture || culture === cropKey(crop)) && (!place || place === choice.place) && (!work || work === choice.work);
}

export function CropPicker({ crop, crops, matches, filters, setFilters, select, wide }: {
  crop: Crop; crops: Crop[]; matches: Crop[]; filters: CropFilters;
  setFilters: (filters: CropFilters) => void; select: (crop: Crop) => void; wide: boolean;
}) {
  const [open, setOpen] = useState<string>();
  const cultures = new Map(crops.map((item) => [cropKey(item), cropName(item)]));
  const places = [...new Set(crops.map(({ method }) => choices[method].place))];
  const works = [...new Set(crops.map(({ method }) => choices[method].work))];

  function dropdown(label: string, options: ReadonlyArray<readonly [string, string]>, selectedId: string, change: (id: string) => void) {
    const value = options.find(([id]) => id === selectedId)?.[1];
    const expanded = open === label;
    return <View style={[s.stack, wide && s.webFilterField]}>
      <Text style={s.strong}>{label}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${value}`}
        accessibilityState={{ expanded }} onPress={() => setOpen(expanded ? undefined : label)}
        style={[s.button, s.between]}>
        <Text style={s.buttonText}>{value}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={color.text} />
      </Pressable>
      {expanded && <ScrollView nestedScrollEnabled style={{ maxHeight: 220 }} contentContainerStyle={s.stack}>
        {[...options].sort(([leftId, left], [rightId, right]) =>
          Number(Boolean(leftId)) - Number(Boolean(rightId)) || alphabetical.compare(left, right),
        ).map(([id, text]) => <Pressable key={id} accessibilityRole="button"
          accessibilityState={{ selected: id === selectedId }}
          style={[s.button, id === selectedId && s.selected]}
          onPress={() => { change(id); setOpen(undefined); }}>
          <Text style={s.buttonText}>{text}</Text>
        </Pressable>)}
      </ScrollView>}
    </View>;
  }

  function filter(field: keyof CropFilters, label: string, options: ReadonlyArray<readonly [string, string]>) {
    return dropdown(label, [['', 'Kõik'], ...options], filters[field], (id) => setFilters({ ...filters, [field]: id }));
  }

  return <View style={[s.card, wide && s.webFilters]}>
    {filter('culture', 'Kultuur', [...cultures])}
    {filter('place', 'Kasvukoht', places.map((place) => [place, place]))}
    {filter('work', 'Töö', works.map((work) => [work, work]))}
    {matches.length > 1 && dropdown('Vaadatav variant', matches.map((item) => (
      [item.id, `${cropName(item)} · ${METHOD[item.method]}`]
    )), crop.id, (id) => {
      const item = matches.find((match) => match.id === id);
      if (item) select(item);
    })}
  </View>;
}
