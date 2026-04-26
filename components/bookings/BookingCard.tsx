import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, Clock, Scissors } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

interface BookingCardProps {
  item: any;
  isUpcoming: boolean;
  onCancel: (id: string) => void;
  isCancelling: boolean;
}

export const BookingCard = ({ item, isUpcoming, onCancel, isCancelling }: BookingCardProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const dateLocale = isRTL ? ar : enUS;

  const statusStyle = item.status === 'confirmed' ? styles.statusConfirmed : 
                     item.status === 'pending' ? styles.statusPending :
                     item.status === 'cancelled' ? styles.statusCancelled : 
                     item.status === 'completed' ? styles.statusCompleted : styles.statusMuted;

  return (
    <Card style={styles.card} glass={isUpcoming}>
      <View style={[styles.cardHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={[styles.headerLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={styles.iconWrapper}>
            <Scissors color={COLORS.primary} size={18} />
          </View>
          <View style={[styles.headerText, isRTL ? { marginRight: 12, marginLeft: 0 } : { marginLeft: 12 }]}>
            <Text style={[styles.serviceName, { textAlign: isRTL ? 'right' : 'left' }]}>
              {item.services?.name}
            </Text>
            <Text style={[styles.statusText, statusStyle, { textAlign: isRTL ? 'right' : 'left' }]}>
              {t(`bookings.card.status.${item.status}`)}
            </Text>
          </View>
        </View>
        <Text style={styles.price}>${item.services?.price}</Text>
      </View>

      <View style={[styles.infoContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={[styles.infoItem, isRTL ? { marginLeft: 24, marginRight: 0 } : { marginRight: 24 }, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <Calendar size={14} color="#737373" />
          <Text style={[styles.infoText, isRTL ? { marginRight: 8, marginLeft: 0 } : { marginLeft: 8 }]}>
            {format(parseISO(item.date), 'EEE, MMM d', { locale: dateLocale })}
          </Text>
        </View>
        <View style={[styles.infoItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <Clock size={14} color="#737373" />
          <Text style={[styles.infoText, isRTL ? { marginRight: 8, marginLeft: 0 } : { marginLeft: 8 }]}>
            {item.time.slice(0, 5)}
          </Text>
        </View>
      </View>

      <View style={[styles.barberRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.barbers?.name[0]}</Text>
        </View>
        <Text style={[styles.barberLabel, isRTL ? { marginRight: 8, marginLeft: 0 } : { marginLeft: 8 }]}>
          {t('bookings.card.barber')}{' '}
          <Text style={styles.barberValue}>{item.barbers?.name}</Text>
        </Text>
      </View>

      {isUpcoming && item.status !== 'cancelled' && (
        <View style={[styles.buttonRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <Button 
            title={t('bookings.card.reschedule')} 
            variant="outline" 
            size="sm" 
            style={styles.flex1}
            onPress={() => {}} 
          />
          <Button 
            title={t('bookings.card.cancel')} 
            variant="secondary" 
            size="sm" 
            style={styles.flex1}
            onPress={() => onCancel(item.id)}
            loading={isCancelling}
          />
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  cardHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    alignItems: 'center',
  },
  iconWrapper: {
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    padding: 8,
    borderRadius: BORDER_RADIUS.md,
  },
  headerText: {
  },
  serviceName: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 18,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statusConfirmed: { color: COLORS.success },
  statusPending: { color: '#eab308' },
  statusCancelled: { color: COLORS.error },
  statusCompleted: { color: COLORS.primary },
  statusMuted: { color: COLORS.textMuted },
  price: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 18,
  },
  infoContainer: {
    flexWrap: 'wrap',
  },
  infoItem: {
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  barberRow: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.cardLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
  },
  barberLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  barberValue: {
    color: COLORS.text,
  },
  buttonRow: {
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  flex1: { flex: 1 },
});
