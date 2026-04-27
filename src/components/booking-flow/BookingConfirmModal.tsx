import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, Clock, User, Scissors, X, Check } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';
import { Button } from '../ui/Button';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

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
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const dateLocale = isRTL ? ar : enUS;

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
          <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Text style={styles.headerTitle}>{t('booking_flow.summary.title')}</Text>
            <TouchableOpacity onPress={onClose} disabled={loading}>
              <X color={COLORS.textMuted} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.summaryBox}>
            <View style={[styles.item, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.iconWrapper, isRTL ? { marginLeft: 16, marginRight: 0 } : { marginRight: 16 }]}>
                <Scissors color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={[styles.itemLabel, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {t('booking_flow.summary.service')}
                </Text>
                <Text style={[styles.itemValue, { textAlign: isRTL ? 'right' : 'left' }]}>{service.name}</Text>
                <Text style={[styles.itemSub, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {service.duration} {t('booking_flow.summary.min')} • ${service.price}
                </Text>
              </View>
            </View>

            <View style={[styles.item, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.iconWrapper, isRTL ? { marginLeft: 16, marginRight: 0 } : { marginRight: 16 }]}>
                <User color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={[styles.itemLabel, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {t('booking_flow.summary.barber')}
                </Text>
                <Text style={[styles.itemValue, { textAlign: isRTL ? 'right' : 'left' }]}>{barber.name}</Text>
              </View>
            </View>

            <View style={[styles.item, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.iconWrapper, isRTL ? { marginLeft: 16, marginRight: 0 } : { marginRight: 16 }]}>
                <Calendar color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={[styles.itemLabel, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {t('booking_flow.summary.date')}
                </Text>
                <Text style={[styles.itemValue, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {format(parseISO(date), 'EEEE, MMM d, yyyy', { locale: dateLocale })}
                </Text>
              </View>
            </View>

            <View style={[styles.item, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.iconWrapper, isRTL ? { marginLeft: 16, marginRight: 0 } : { marginRight: 16 }]}>
                <Clock color={COLORS.primary} size={20} />
              </View>
              <View>
                <Text style={[styles.itemLabel, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {t('booking_flow.summary.time')}
                </Text>
                <Text style={[styles.itemValue, { textAlign: isRTL ? 'right' : 'left' }]}>{time}</Text>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.statusNote}>
              <Text style={styles.statusNoteText}>
                {t('booking_flow.summary.status_note')}
              </Text>
            </View>
            <Button
              title={t('booking_flow.summary.confirm')}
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
    alignItems: 'center',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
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
});
