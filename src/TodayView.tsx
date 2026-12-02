import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, Platform, Pressable, Text, View } from 'react-native';
import { METHOD, TIME_ZONE, formatDay, fullDay, localDay, recommended, withSowingPeriod, type Crop, type Day, type LunarPeriod } from './calendar';
import { Button, Choice, CropRow, IconButton, Source, degrees, weatherIcon } from './components';
import { growingSiteFor, regionalSowingFit } from './garden';
import { color, s } from './theme';
import type { useWeather } from './useWeather';
import { WEATHER_SOURCE, weatherLabel, type Place } from './weather';

const todayFilters = [['all', 'Kõik'], ...Object.entries(METHOD)] as const;
const forecastWeekday = new Intl.DateTimeFormat('et-EE', { weekday: 'narrow', timeZone: 'UTC' });
const forecastTime = new Intl.DateTimeFormat('et-EE', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit' });

function WeatherCard({ place, currentDay, selectDay, choosePlace, weather }: {
  place: Place; currentDay: Day; selectDay: (day: Day) => void; choosePlace: () => void; weather: ReturnType<typeof useWeather>;
}) {
  const { forecast, error, loading, refresh } = weather;
  const weatherToday = forecast?.days.find(({ day }) => day === currentDay);
  const days = forecast?.days.filter(({ day }) => day >= currentDay) ?? [];
  const loadedAt = forecast && new Date(forecast.loadedAt);
  const loadedTime = loadedAt && `${formatDay(localDay(loadedAt))} ${forecastTime.format(loadedAt)}`;
  return <View style={s.hero}>
    <View pointerEvents="none" style={s.orbit} /><View pointerEvents="none" style={s.orbitInner} />
    <View style={s.between}>
      <Pressable style={[s.row, { minHeight: 44 }]} onPress={choosePlace} accessibilityRole="button" accessibilityLabel={`Muuda ilma asukohta, ${place.name}`}>
        <Ionicons name="location-outline" size={18} color={color.leaf} />
        <Text style={[s.strong, s.white]}>{place.name}</Text>
        <Ionicons name="chevron-down" size={15} color={color.leaf} />
      </Pressable>
      <IconButton label="Uuenda ilmaprognoosi" icon="refresh-outline" light onPress={refresh} />
    </View>
    {weatherToday ? <View style={s.between}>
      <View style={[s.grow, s.stack]}>
        <Text style={s.temperature}>{degrees(error ? weatherToday.high : forecast?.temperature ?? weatherToday.high)}</Text>
        <Text style={[s.small, s.onGreen]}>{error ? 'Prognoositud maksimum' : weatherLabel(forecast?.code ?? weatherToday.code)}</Text>
      </View>
      <Ionicons name={weatherIcon(forecast?.code ?? weatherToday.code)} size={58} color={color.leaf} />
    </View> : <View style={s.stack}>
      <Text style={[s.subheading, s.white]}>Kohalik ilm</Text>
      <Text accessibilityLiveRegion="polite" style={[s.small, s.onGreen]}>
        {loading ? 'Laadin ilmaprognoosi…' : 'Tänase päeva prognoos pole saadaval.'}
      </Text>
    </View>}
    {days.length > 0 && <View style={s.forecastStrip}>{days.map(({ day, high, code }) => (
      <Pressable key={day} accessibilityRole="button" accessibilityLabel={`${formatDay(day)}, ${weatherLabel(code)}, ${degrees(high)}`}
        onPress={() => selectDay(day)} style={[s.forecastCell, day === currentDay && s.forecastSelected]}>
        <Text style={[s.small, s.onGreen]}>{forecastWeekday.format(new Date(day))}</Text>
        <Ionicons name={weatherIcon(code)} size={17} color={color.white} />
        <Text style={[s.small, s.white]}>{degrees(high)}</Text>
      </Pressable>
    ))}</View>}
    {!!loadedTime && days.length > 0 && <Text style={[s.small, s.onGreen]}>{error ? 'Viimati laaditud prognoos' : 'Laaditud'} · {loadedTime}</Text>}
  </View>;
}

export function TodayView({ today, crops, place, weather, greenhouseMin, todayFilter, setTodayFilter, sowingPeriod, wideWeb, openDay, choosePlace }: {
  today: Day; crops: Crop[]; place?: Place; weather: ReturnType<typeof useWeather>; greenhouseMin: number;
  todayFilter: string; setTodayFilter: (filter: string) => void; sowingPeriod?: LunarPeriod; wideWeb: boolean;
  openDay: (day: Day, crop?: Crop) => void; choosePlace: () => void;
}) {
  const todayCrops = crops.filter(({ method }) => todayFilter === 'all' || method === todayFilter);
  const forecastDays = weather.forecast?.days ?? [];
  const todayForecast = forecastDays.find((item) => item.day === today);
  const todayFits = todayCrops.map((item) => ({ crop: item, fit: regionalSowingFit(item, today, todayForecast, greenhouseMin) }));
  const activeCrops = todayFits.filter(({ fit }) => fit === 'suitable').map(({ crop: item }) => item);
  const missingConditions = todayFits.some(({ fit }) => fit === 'unknown');
  const nextSuitable = activeCrops.length ? [] : todayCrops.flatMap((item) => {
    const next = forecastDays.find((forecast) => forecast.day > today &&
      regionalSowingFit(item, forecast.day, forecast, greenhouseMin) === 'suitable');
    return next ? [{ crop: item, start: next.day }] : [];
  }).sort((left, right) => left.start.localeCompare(right.start)).slice(0, 3);

  return <>
    <Text accessibilityRole="header" style={s.heading}>{Platform.OS === 'web' ? 'Täna aias' : fullDay(today)}</Text>
    <View style={wideWeb ? s.webDashboard : s.section}>
      <View style={wideWeb && s.webDashboardWeather}>
        {place ? <WeatherCard place={place} currentDay={today} selectDay={openDay} choosePlace={choosePlace} weather={weather} />
          : <ActivityIndicator color={color.green} />}
      </View>
      <View style={wideWeb ? [s.card, s.webDashboardTasks] : s.section}>
        <Text accessibilityRole="header" style={s.subheading}>Mida täna külvata või istutada?</Text>
        {place && <Text style={s.small}>{place.name} · {weather.error && weather.forecast ? 'viimati laaditud prognoos' : 'kohalik prognoos'}</Text>}
        <Choice value={todayFilter} options={todayFilters} onChange={setTodayFilter} />
        {activeCrops.length ? <View style={wideWeb ? s.stack : s.card}>{activeCrops.map((item) => <CropRow key={item.id} crop={item}
          detail={`${METHOD[item.method]}${item.method === 'indoors' ? ' · külviaja järgi' : ''}${recommended(withSowingPeriod(item, sowingPeriod), today) ? ' · kuu järgi soovitatud' : ''}`}
          onPress={() => openDay(today, item)} />)}</View>
          : <Text style={s.body}>{todayFits.every(({ fit }) => fit === 'outside')
            ? 'Täna jääb valitud tööde tavapärasest külvi- või istutusajast välja.'
            : missingConditions ? 'Tänaseid sobivaid töid ei saanud kinnitada.'
              : 'Tänase prognoosi järgi on valitud töödeks liiga jahe.'}</Text>}
        {missingConditions && <Text accessibilityLiveRegion="polite" style={s.small}>{weather.loading
          ? 'Kontrollin kohalikke õhu- ja mullatemperatuure…'
          : 'Kõigi välitööde hindamiseks pole kohalikke õhu- ja mullaandmeid.'}</Text>}
        {nextSuitable.length > 0 && <>
          <Text accessibilityRole="header" style={s.subheading}>Lähimad sobivad päevad</Text>
          <View style={wideWeb ? s.stack : s.card}>{nextSuitable.map(({ crop: item, start }) => <CropRow key={item.id} crop={item}
            detail={`${formatDay(start)} · ${METHOD[item.method]}`} onPress={() => openDay(start, item)} />)}</View>
        </>}
        {(activeCrops.some((item) => growingSiteFor(item) === 'greenhouse') ||
          nextSuitable.some(({ crop: item }) => growingSiteFor(item) === 'greenhouse')) &&
          <Text style={s.small}>Kasvuhoone soovituse puhul kontrolli tegelikku temperatuuri kohapeal.</Text>}
        {activeCrops.length === 0 && nextSuitable.length === 0 && <Button title="Vaata külvikalendrit" onPress={() => openDay(today)} />}
      </View>
    </View>
    <Source url={WEATHER_SOURCE} title="Ilmaandmed: Open-Meteo" />
  </>;
}
