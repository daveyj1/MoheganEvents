import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Calendar, type DateData } from "react-native-calendars";
import { colors, text } from "@/constants/theme";
import { formatDate } from "@/utils/formatDate";

type CalendarModalProps = {
  visible: boolean;
  startDate: string | null;
  endDate: string | null;
  onApply: (startDate: string | null, endDate: string | null) => void;
  onCancel: () => void;
};

// Calendar modal used in the filters bottom sheet implemented using the react-native-calendars package
export function CalendarModal({
  visible,
  startDate,
  endDate,
  onApply,
  onCancel,
}: CalendarModalProps) {
  const [draftStart, setDraftStart] = useState<string | null>(startDate);
  const [draftEnd, setDraftEnd] = useState<string | null>(endDate);

  function handleShow() {
    setDraftStart(startDate);
    setDraftEnd(endDate);
  }

  function changeDraft(start: string | null, end: string | null) {
    setDraftStart(start);
    setDraftEnd(end);
  }

  function handleDayPress(day: DateData) {
    const tapped = day.dateString; // "YYYY-MM-DD"

    if (draftStart === null || draftEnd !== null) {
      changeDraft(tapped, null);
    } else if (tapped < draftStart) {
      changeDraft(tapped, null);
    } else {
      changeDraft(draftStart, tapped);
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onShow={handleShow}
      onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <View style={styles.card} onStartShouldSetResponder={() => true}>
          <Text style={styles.title}>Select dates</Text>
          <Text style={styles.summary}>
            {describeRange(draftStart, draftEnd)}
          </Text>

          <Calendar
            onDayPress={handleDayPress}
            markingType="period"
            markedDates={buildMarkedDates(draftStart, draftEnd)}
            theme={{
              calendarBackground: colors.white,
              monthTextColor: colors.purple,
              textMonthFontWeight: "bold",
              arrowColor: colors.pink,
              todayTextColor: colors.pink,
              dayTextColor: colors.purple,
              textDisabledColor: colors.lightGray,
              textSectionTitleColor: colors.lightPink,
            }}
          />

          <View style={styles.buttonRow}>
            <Pressable
              onPress={() => changeDraft(null, null)}
              style={[styles.button, styles.clearButton]}
              accessibilityRole="button">
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
            <Pressable
              onPress={() => onApply(draftStart, draftEnd)}
              style={[styles.button, styles.closeButton]}
              accessibilityRole="button">
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
}

// Sets the description string at the top of the calendar modal
function describeRange(
  startDate: string | null,
  endDate: string | null,
): string {
  if (startDate === null) return "Tap a start date";
  if (endDate === null) return `${formatDate(startDate)} – tap an end date`;
  return `${formatDate(startDate)} – ${formatDate(endDate)}`;
}

// Converts start and end dates into the format that the calendar component expects
function buildMarkedDates(startDate: string | null, endDate: string | null) {
  const marked: Record<
    string,
    {
      startingDay?: boolean;
      endingDay?: boolean;
      color: string;
      textColor: string;
    }
  > = {};

  if (startDate === null) return marked;

  const lastDate = endDate ?? startDate;
  const current = new Date(`${startDate}T00:00:00Z`);
  let dateString = startDate;

  while (dateString <= lastDate) {
    marked[dateString] = {
      startingDay: dateString === startDate,
      endingDay: dateString === lastDate,
      color:
        dateString === startDate || dateString === lastDate
          ? colors.pink
          : colors.pinkBackground,
      textColor:
        dateString === startDate || dateString === lastDate
          ? colors.white
          : colors.purple,
    };

    current.setUTCDate(current.getUTCDate() + 1);
    dateString = current.toISOString().slice(0, 10);
  }

  return marked;
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.pink,
    padding: 16,
    gap: 8,
  },
  title: {
    ...text.header,
    fontSize: 18,
    textAlign: "center",
  },
  summary: {
    ...text.body,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.pink,
    paddingVertical: 12,
    alignItems: "center",
  },
  clearButton: {
    backgroundColor: colors.white,
  },
  clearButtonText: {
    ...text.header,
    color: colors.pink,
  },
  closeButton: {
    backgroundColor: colors.pink,
  },
  closeButtonText: {
    ...text.header,
    color: colors.white,
  },
});
