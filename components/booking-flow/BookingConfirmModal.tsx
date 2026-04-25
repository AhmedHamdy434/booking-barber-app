import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, Clock, User, Scissors, X, Check } from 'lucide-react-native';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';
import { Button } from '../ui/Button';
import { format, parseISO } from 'date-fns';

interface BookingConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  service: any;
  barber: any;
  date: string;
  time: string;
  loading: boolean;
}

export const BookingConfirmModal = ({
  visible,
  onClose,
  onConfirm,
  service,
  barber,
  date,
  time,
  loading,
}: BookingConfirmModalProps) => {
  if (!service || !barber || !date || !time) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Booking Summary</Text>
            <TouchableOpacity onPress={onClose} disabled={loading}>
              <X color={COLORS.textMuted} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.summaryBox}>
            <View style={styles.item}>
              <View style={styles.iconWrapper}>
                <Scissors color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={styles.itemLabel}>Service</Text>
                <Text style={styles.itemValue}>{service.name}</Text>
                <Text style={styles.itemSub}>{service.duration} min • ${service.price}</Text>
              </View>
            </View>

            <View style={styles.item}>
              <View style={styles.iconWrapper}>
                <User color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={styles.itemLabel}>Barber</Text>
                <Text style={styles.itemValue}>{barber.name}</Text>
              </View>
            </View>

            <View style={styles.item}>
              <View style={styles.iconWrapper}>
                <Calendar color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={styles.itemLabel}>Date</Text>
                <Text style={styles.itemValue}>
                  {format(parseISO(date), 'EEEE, MMM d, yyyy')}
                </Text>
              </View>
            </View>

            <View style={styles.item}>
              <View style={styles.iconWrapper}>
                <Clock color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={styles.itemLabel}>Time</Text>
                <Text style={styles.itemValue}>{time}</Text>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.statusNote}>
              <Text style={styles.statusNoteText}>
                Your booking will be set to <Text style={styles.bold}>Pending</Text> until approved by the barber.
              </Text>
            </View>
            <Button
              title="Confirm Booking"
              onPress={onConfirm}
              loading={loading}
              icon={<Check color="#fff" size={20} />}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  summaryBox: {
    padding: 20,
    gap: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  itemLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  itemValue: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemSub: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statusNote: {
    marginBottom: 20,
    padding: 12,
    backgroundColor: 'rgba(234, 179, 8, 0.05)',
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.1)',
  },
  statusNoteText: {
    color: '#eab308',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  bold: {
    fontWeight: 'bold',
  },
});
