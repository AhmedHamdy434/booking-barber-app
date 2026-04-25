import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';
import { Clock, AlertCircle, CheckCircle2, Calendar, Edit3, X, Check } from 'lucide-react-native';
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
  const [manualModalVisible, setManualModalVisible] = useState(false);
  const [manualHH, setManualHH] = useState('');
  const [manualMM, setManualMM] = useState('');

  const handleManualConfirm = () => {
    // Basic validation
    const hh = parseInt(manualHH);
    const mm = parseInt(manualMM);

    if (isNaN(hh) || isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
      Alert.alert('Invalid Time', 'Please enter a valid time (00-23 : 00-59)');
      return;
    }

    const timeStr = `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`;
    
    // Check against working hours
    if (workingHours) {
      if (timeStr < workingHours.start || timeStr > workingHours.end) {
        Alert.alert('Out of Range', `Barber works from ${workingHours.start} to ${workingHours.end}`);
        return;
      }
    }

    // Check for overlap
    const isAvailable = availableSlots.includes(timeStr); 
    // Note: availableSlots is filtered by 15min intervals. 
    // For manual entry, we should use the utility check.
    // We need to pass the existing bookings list here or just use the occupiedRanges list.
    
    // Simple overlap check using occupiedRanges
    const newStart = parse(timeStr, 'HH:mm', new Date());
    const newEnd = addMinutes(newStart, serviceDuration);

    for (const range of occupiedRanges) {
      const bStart = parse(range.start, 'HH:mm', new Date());
      const bEnd = parse(range.end, 'HH:mm', new Date());

      if (isBefore(newStart, bEnd) && isAfter(newEnd, bStart)) {
        Alert.alert('Time Conflict', `This time overlaps with: ${range.start} - ${range.end} (${range.service})`);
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
      {/* 1. Working Hours Summary */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Clock size={18} color={COLORS.primary} />
          <Text style={styles.sectionTitle}>Working Hours (ساعات العمل)</Text>
        </View>
        {workingHours ? (
          <View style={styles.hoursBadge}>
            <Text style={styles.hoursText}>
              From {workingHours.start} to {workingHours.end}
            </Text>
          </View>
        ) : (
          <Text style={styles.errorText}>No availability for this day.</Text>
        )}
      </View>

      {/* 2. Occupied Mawa'id (Mahjouza) */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <AlertCircle size={18} color={COLORS.error} />
          <Text style={styles.sectionTitle}>Booked Times (المواعيد المحجوزة)</Text>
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
          <Text style={styles.mutedText}>No bookings for this day yet.</Text>
        )}
      </View>

      {/* 3. Available Mawa'id (Mutaha) */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CheckCircle2 size={18} color={COLORS.success} />
          <Text style={styles.sectionTitle}>Available Suggestions (مواعيد مقترحة)</Text>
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
            <Text style={styles.mutedText}>No available slots found.</Text>
          )}
        </ScrollView>
      </View>

      {/* 4. Manual Input Placeholder */}
      <View style={styles.inputSection}>
        <View style={styles.inputLabelRow}>
          <Text style={styles.label}>Selected Time (الوقت المختار)</Text>
          <TouchableOpacity 
            style={styles.manualBtn}
            onPress={() => setManualModalVisible(true)}
          >
            <Edit3 size={16} color={COLORS.primary} />
            <Text style={styles.manualBtnText}>Enter manually</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.timeInput}>
          <Clock size={20} color={COLORS.primary} />
          <Text style={[styles.timeInputValue, !selectedTime && styles.placeholder]}>
            {selectedTime || "Select or enter a time..."}
          </Text>
        </View>
      </View>

      {/* Manual Entry Modal */}
      <Modal
        visible={manualModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setManualModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Manual Time Entry</Text>
              <TouchableOpacity onPress={() => setManualModalVisible(false)}>
                <X size={24} color={COLORS.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalSub}>Enter your preferred time (HH:MM)</Text>
              
              <View style={styles.timeInputsRow}>
                <View style={styles.inputBox}>
                  <Text style={styles.inputLabel}>Hour</Text>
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
                  <Text style={styles.inputLabel}>Minute</Text>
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
                <Text style={styles.noteText}>System will check for conflicts automatically.</Text>
              </View>
            </View>

            <View style={styles.modalFooter}>
              <Button
                title="Apply Time"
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
  hoursBadge: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: BORDER_RADIUS.md,
    alignSelf: 'flex-start',
  },
  hoursText: {
    color: COLORS.primary,
    fontWeight: 'bold',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  },
  serviceName: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  slotsGrid: {
    gap: 12,
    paddingRight: 24,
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: 16,
    gap: 12,
  },
  timeInputValue: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: 'normal',
  },
  inputLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  manualBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.md,
  },
  manualBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  noteText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  modalFooter: {
    paddingBottom: 24,
  },
});
