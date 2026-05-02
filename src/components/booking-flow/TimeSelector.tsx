import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { Clock, AlertCircle, CheckCircle2, Calendar, Edit3, X, Check } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';
import { Button } from '../ui/Button';
import { parse, isWithinInterval, addMinutes, format, isBefore, isAfter } from 'date-fns';
import { useState } from 'react';
import { bookingUtils } from '../../utils/bookingUtils';

interface TimeSelectorProps {
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  availableSlots: string[];
  occupiedRanges: any[];
  workingHours: { start: string, end: string } | null;
  isLoading: boolean;
  serviceDuration: number;
}

export const TimeSelector = ({
  selectedTime,
  onTimeSelect,
  availableSlots,
  occupiedRanges,
  workingHours,
  isLoading,
  serviceDuration
}: TimeSelectorProps) => {
  const { t } = useTranslation();
  const { currentTheme: COLORS } = useTheme();

  const [manualModalVisible, setManualModalVisible] = useState(false);
  const [manualHH, setManualHH] = useState('');
  const [manualMM, setManualMM] = useState('');

  const handleManualConfirm = () => {
    const hh = parseInt(manualHH);
    const mm = parseInt(manualMM);

    if (isNaN(hh) || isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
      Alert.alert(t('booking_flow.time_selector.validation.invalid_time'), t('booking_flow.time_selector.validation.invalid_time_desc'));
      return;
    }

    const timeStr = `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`;
    
    if (workingHours) {
      if (timeStr < workingHours.start || timeStr > workingHours.end) {
        Alert.alert(
          t('booking_flow.time_selector.validation.out_of_range'), 
          t('booking_flow.time_selector.validation.out_of_range_desc', { start: workingHours.start, end: workingHours.end })
        );
        return;
      }
    }

    const newStart = parse(timeStr, 'HH:mm', new Date());
    const newEnd = addMinutes(newStart, serviceDuration);

    for (const range of occupiedRanges) {
      const bStart = parse(range.start, 'HH:mm', new Date());
      const bEnd = parse(range.end, 'HH:mm', new Date());

      if (isBefore(newStart, bEnd) && isAfter(newEnd, bStart)) {
        Alert.alert(
          t('booking_flow.time_selector.validation.conflict'), 
          t('booking_flow.time_selector.validation.conflict_desc', { start: range.start, end: range.end, service: range.service })
        );
        return;
      }
    }

    onTimeSelect(timeStr);
    setManualModalVisible(false);
    setManualHH('');
    setManualMM('');
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Clock size={18} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>
            {t('booking_flow.time_selector.working_hours')}
          </Text>
        </View>
        {workingHours ? (
          <View style={styles.hoursBadge}>
            <Text style={styles.hoursText}>
              {t('booking_flow.time_selector.from_to', { start: workingHours.start, end: workingHours.end })}
            </Text>
          </View>
        ) : (
          <Text style={styles.errorText}>
            {t('booking_flow.time_selector.no_availability')}
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AlertCircle size={18} color={COLORS.error} />
          <Text style={styles.sectionTitle}>
            {t('booking_flow.time_selector.booked_times')}
          </Text>
        </View>
        {occupiedRanges.length > 0 ? (
          <View style={styles.rangesContainer}>
            {occupiedRanges.map((range, index) => (
              <View key={index} style={styles.rangeItem}>
                <View style={styles.dot} />
                <Text style={styles.rangeText}>
                  {range.start} - {range.end} <Text style={styles.serviceName}>({range.service})</Text>
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.mutedText}>
            {t('booking_flow.time_selector.no_bookings')}
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CheckCircle2 size={18} color={COLORS.success} />
          <Text style={styles.sectionTitle}>
            {t('booking_flow.time_selector.available_suggestions')}
          </Text>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.slotsGrid}
        >
          {availableSlots.length > 0 ? (
            availableSlots.map((slot, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.slotBtn,
                  selectedTime === slot && styles.slotBtnActive
                ]}
                onPress={() => onTimeSelect(slot)}
              >
                <Text 
                  style={[
                    styles.slotText,
                    selectedTime === slot && styles.slotTextActive
                  ]}
                >
                  {slot}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.mutedText}>
              {t('booking_flow.time_selector.no_available_slots')}
            </Text>
          )}
        </ScrollView>
      </View>

      <View style={styles.inputSection}>
        <View style={styles.inputLabelRow}>
          <Text style={styles.label}>{t('booking_flow.time_selector.selected_time')}</Text>
          <TouchableOpacity 
            style={styles.manualBtn}
            onPress={() => setManualModalVisible(true)}
          >
            <Edit3 size={16} color={COLORS.primary} />
            <Text style={styles.manualBtnText}>
              {t('booking_flow.time_selector.enter_manually')}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.timeInput}>
          <Clock size={20} color={COLORS.primary} />
          <Text style={[
            styles.timeInputValue, 
            !selectedTime && styles.placeholder
          ]}>
            {selectedTime || t('booking_flow.time_selector.placeholder')}
          </Text>
        </View>
      </View>

      <Modal
        visible={manualModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setManualModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('booking_flow.time_selector.manual.title')}</Text>
              <TouchableOpacity onPress={() => setManualModalVisible(false)}>
                <X size={24} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalSub}>{t('booking_flow.time_selector.manual.subtitle')}</Text>
              
              <View style={styles.timeInputsRow}>
                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>{t('booking_flow.time_selector.manual.hour')}</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="HH"
                    placeholderTextColor="#404040"
                    keyboardType="number-pad"
                    maxLength={2}
                    value={manualHH}
                    onChangeText={setManualHH}
                    autoFocus
                  />
                </View>
                <Text style={styles.colon}>:</Text>
                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>{t('booking_flow.time_selector.manual.minute')}</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="MM"
                    placeholderTextColor="#404040"
                    keyboardType="number-pad"
                    maxLength={2}
                    value={manualMM}
                    onChangeText={setManualMM}
                  />
                </View>
              </View>

              <View style={styles.modalNote}>
                <AlertCircle size={14} color={COLORS.textMuted} />
                <Text style={styles.noteText}>
                  {t('booking_flow.time_selector.manual.note')}
                </Text>
              </View>
            </View>

            <View style={styles.modalFooter}>
              <Button
                title={t('booking_flow.time_selector.manual.apply')}
                onPress={handleManualConfirm}
                icon={<Check size={20} color="#fff" />}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    alignItems: 'center',
    gap: 8,
    flexDirection: 'row',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
  hoursBadge: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignSelf: 'flex-start',
  },
  hoursText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    textAlign: 'auto',
  },
  rangesContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.1)',
  },
  rangeItem: {
    alignItems: 'center',
    gap: 8,
    flexDirection: 'row',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.error,
  },
  rangeText: {
    color: COLORS.text,
    fontSize: 14,
    textAlign: 'auto',
  },
  serviceName: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  slotsGrid: {
    gap: 12,
    paddingEnd: 24,
    paddingStart: 24,
  },
  slotBtn: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    minWidth: 80,
    alignItems: 'center',
  },
  slotBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  slotText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  slotTextActive: {
    color: COLORS.white,
  },
  mutedText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontStyle: 'italic',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
  },
  inputSection: {
    gap: 8,
    marginTop: 8,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
  timeInput: {
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    flexDirection: 'row',
  },
  timeInputValue: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginStart: 12,
  },
  placeholder: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: 'normal',
  },
  inputLabelRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    flexDirection: 'row',
  },
  manualBtn: {
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
  },
  manualBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
    marginStart: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  modalHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    flexDirection: 'row',
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalBody: {
    alignItems: 'center',
    marginBottom: 32,
  },
  modalSub: {
    color: COLORS.textMuted,
    marginBottom: 24,
  },
  timeInputsRow: {
    alignItems: 'center',
    gap: 16,
    flexDirection: 'row',
  },
  inputBox: {
    width: 80,
    gap: 8,
  },
  inputLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  textInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    color: COLORS.text,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 12,
  },
  colon: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
  },
  modalNote: {
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
    flexDirection: 'row',
  },
  noteText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginStart: 8,
  },
  modalFooter: {
    paddingBottom: 24,
  },
});
