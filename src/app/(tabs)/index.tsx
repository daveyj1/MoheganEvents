import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  BottomSheet,
  CalendarModal,
  DateRangePill,
  EventTile,
  FilterDropdown,
  FilterPills,
  PrimaryButton,
  SearchBar,
} from "@/components";
import { colors, text } from "@/constants/theme";
import { ALL_TYPES, EVENT_TYPES } from "@/constants/eventTypes";
import { ALL_VENUES, VENUES } from "@/constants/venues";
import { ALL_CATEGORIES, PROMO_CATEGORIES } from "@/constants/promoCategories";
import { getEvents, type Event } from "@/data/events";
import { filterEvents } from "@/utils/filterEvents";
import { formatDateRange } from "@/utils/formatDate";

const PAGE_SIZE = 20;
const LOAD_DELAY_MS = 800;

// Home screen where the user explores different events and promos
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

  // Gets filters and the data to populate the flat list
  const filters = {
    searchText,
    type: selectedType,
    venue: selectedVenue,
    promoCategory: selectedCategory,
    startDate,
    endDate,
  };
  const visibleEvents = filterEvents(events ?? [], filters);

  // Handles lazy loading and stores count to show for each set of filters seen
  const filterKey = JSON.stringify(filters);
  const [page, setPage] = useState({ filterKey, count: PAGE_SIZE });
  const shownCount = page.filterKey === filterKey ? page.count : PAGE_SIZE;
  const hasMore = shownCount < visibleEvents.length;
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Called by the FlatList when the user scrolls near the bottom
  function loadMore() {
    if (isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);
    setTimeout(() => {
      setPage({ filterKey, count: shownCount + PAGE_SIZE });
      setIsLoadingMore(false);
    }, LOAD_DELAY_MS);
  }

  // Checks if filters are in use and shows the user under the search bar
  const activeFilters: string[] = [];
  if (selectedType !== ALL_TYPES) activeFilters.push(selectedType);
  if (selectedVenue !== ALL_VENUES) activeFilters.push(selectedVenue);
  if (selectedCategory !== ALL_CATEGORIES) activeFilters.push(selectedCategory);
  if (startDate !== null)
    activeFilters.push(formatDateRange(startDate, endDate));

  const hasActiveFilters = activeFilters.length > 0;

  // Clear all filters on press of clear filter button
  function clearFilters() {
    setSelectedType(ALL_TYPES);
    setSelectedVenue(ALL_VENUES);
    setSelectedCategory(ALL_CATEGORIES);
    setStartDate(null);
    setEndDate(null);
  }

  // Initial call to the events list to populate the event tiles
  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  if (events === null) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
      </View>
    );
  }

  // Render the search, filter button, and filter pill components if filters have been chosen
  const renderSearchBarAndFilter = () => (
    <>
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <SearchBar value={searchText} onChangeText={setSearchText} />
        </View>
        <Pressable
          onPress={() => setAreFiltersOpen(true)}
          style={[styles.iconButton, areFiltersOpen && styles.iconButtonActive]}
          accessibilityRole="button"
          accessibilityLabel="Show filters">
          <Ionicons
            name="options-outline"
            size={24}
            color={areFiltersOpen ? colors.white : colors.pink}
          />
        </Pressable>
      </View>
      {hasActiveFilters && <FilterPills options={activeFilters} />}
    </>
  );

  // Render filter bottom sheet and the different drop downs
  const renderFilterBottomSheet = () => (
    <BottomSheet
      visible={areFiltersOpen}
      title="Filters"
      onClose={() => setAreFiltersOpen(false)}>
      <FilterDropdown
        label="Event Type"
        options={EVENT_TYPES}
        selected={selectedType}
        onSelect={setSelectedType}
      />
      <FilterDropdown
        label="Venue"
        options={VENUES}
        selected={selectedVenue}
        onSelect={setSelectedVenue}
      />
      <FilterDropdown
        label="Category"
        options={PROMO_CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <Text style={styles.sectionLabel}>Dates</Text>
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
      <View style={styles.clearButton}>
        <PrimaryButton
          title="Clear Filters"
          onPress={clearFilters}
          disabled={!hasActiveFilters}
        />
      </View>
    </BottomSheet>
  );

  // Render flatlist of EventTile components
  const renderEventTileList = () => (
    <FlatList
      data={visibleEvents.slice(0, shownCount)}
      keyExtractor={(event) => event.id}
      renderItem={({ item }) => <EventTile event={item} />}
      numColumns={2}
      columnWrapperStyle={{ gap: 8 }}
      contentContainerStyle={{ gap: 8, padding: 8 }}
      style={{ width: "100%" }}
      keyboardDismissMode="on-drag"
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          No events match your current filter settings
        </Text>
      }
      ListFooterComponent={
        isLoadingMore ? (
          <ActivityIndicator color={colors.pink} style={styles.footer} />
        ) : undefined
      }
    />
  );

  return (
    <View style={styles.container}>
      {renderSearchBarAndFilter()}
      {renderFilterBottomSheet()}
      {renderEventTileList()}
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
  sectionLabel: {
    ...text.subText,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  toolbar: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  emptyText: {
    ...text.body,
    textAlign: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  footer: {
    paddingVertical: 16,
  },
  clearButton: {
    paddingHorizontal: 16,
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
