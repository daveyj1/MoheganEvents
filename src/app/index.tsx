import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  LayoutAnimation,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  CalendarModal,
  DateRangePill,
  EventTile,
  FilterPills,
  SearchBar,
} from "@/components";
import { colors } from "../constants/theme";
import { ALL_TYPES, EVENT_TYPES } from "@/constants/eventTypes";
import { ALL_VENUES, VENUES } from "@/constants/venues";
import { ALL_CATEGORIES, PROMO_CATEGORIES } from "@/constants/promoCategories";
import { getEvents, type Event } from "../data/events";
import { filterEvents } from "@/utils/filterEvents";

export default function Index() {
  const [events, setEvents] = useState<Event[] | null>(null);
  const [searchText, setSearchText] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>(ALL_TYPES);
  const [selectedVenue, setSelectedVenue] = useState<string>(ALL_VENUES);
  const [selectedCategory, setSelectedCategory] =
    useState<string>(ALL_CATEGORIES);
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const [areFiltersOpen, setAreFiltersOpen] = useState<boolean>(false);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  const visibleEvents = filterEvents(events ?? [], {
    searchText,
    type: selectedType,
    venue: selectedVenue,
    promoCategory: selectedCategory,
    startDate,
    endDate,
  });

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  function toggleFilters() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAreFiltersOpen((isOpen) => !isOpen);
  }

  if (events === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <SearchBar value={searchText} onChangeText={setSearchText} />
        </View>
        <Pressable
          onPress={toggleFilters}
          style={[styles.iconButton, areFiltersOpen && styles.iconButtonActive]}
          accessibilityRole="button"
          accessibilityLabel={areFiltersOpen ? "Hide filters" : "Show filters"}
          accessibilityState={{ expanded: areFiltersOpen }}>
          <Ionicons
            name="options-outline"
            size={24}
            color={areFiltersOpen ? colors.white : colors.pink}
          />
        </Pressable>
      </View>
      {areFiltersOpen && (
        <>
          <FilterPills
            options={EVENT_TYPES}
            selected={selectedType}
            onSelect={setSelectedType}
          />
          <FilterPills
            options={VENUES}
            selected={selectedVenue}
            onSelect={setSelectedVenue}
          />
          <FilterPills
            options={PROMO_CATEGORIES}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <View style={styles.toolbar}>
            <Pressable
              onPress={() => setIsCalendarOpen(true)}
              style={styles.iconButton}
              accessibilityRole="button"
              accessibilityLabel="Filter by dates">
              <Ionicons name="calendar-outline" size={24} color={colors.pink} />
            </Pressable>
            {startDate !== null && (
              <DateRangePill
                startDate={startDate}
                endDate={endDate}
                onClear={() => {
                  setStartDate(null);
                  setEndDate(null);
                }}
              />
            )}
          </View>
        </>
      )}
      <CalendarModal
        visible={isCalendarOpen}
        startDate={startDate}
        endDate={endDate}
        onApply={(start, end) => {
          setStartDate(start);
          setEndDate(end);
          setIsCalendarOpen(false);
        }}
        onCancel={() => setIsCalendarOpen(false)}
      />
      <FlatList
        data={visibleEvents.slice(0, 20)}
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventTile event={item} />}
        numColumns={2}
        columnWrapperStyle={{ gap: 8 }}
        contentContainerStyle={{ gap: 8, padding: 8 }}
        style={{ width: "100%" }}
        keyboardDismissMode="on-drag"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  searchRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 8,
  },
  searchBar: {
    flex: 1,
  },
  toolbar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 8,
  },
  iconButton: {
    borderWidth: 2,
    borderColor: colors.pink,
    borderRadius: 999,
    backgroundColor: "white",
    padding: 8,
  },
  iconButtonActive: {
    backgroundColor: colors.pink,
  },
});
