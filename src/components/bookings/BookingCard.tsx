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
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const statusStyle = item.status === 'confirmed' ? styles.statusConfirmed : 
                     item.status === 'pending' ? styles.statusPending :
                     item.status === 'cancelled' ? styles.statusCancelled : 
                     item.status === 'completed' ? styles.statusCompleted : styles.statusMuted;

  return (
    <Card style={styles.card} glass={isUpcoming}>
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <View style={styles.iconWrapper}>
            <Scissors color={COLORS.primary} size={18} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.serviceName}>
              {item.services?.name}
            </Text>
            <Text style={[styles.statusText, statusStyle]}>
              {t(`bookings.card.status.${item.status}`)}
            </Text>
          </View>
        </View>
        <Text style={styles.price}>${item.services?.price}</Text>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoItem}>
          <Calendar size={14} color="#737373" />
          <Text style={styles.infoText}>
            {format(parseISO(item.date), 'EEE, MMM d', { locale: dateLocale })}
          </Text>
        </View>
        <View style={styles.infoItem}>
          <Clock size={14} color="#737373" />
          <Text style={styles.infoText}>
            {item.time.slice(0, 5)}
          </Text>
        </View>
      </View>

      <View style={styles.barberRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.barbers?.name[0]}</Text>
        </View>
        <Text style={styles.barberLabel}>
          {t('bookings.card.barber')}{' '}
          <Text style={styles.barberValue}>{item.barbers?.name}</Text>
        </Text>
      </View>

      {isUpcoming && item.status !== 'cancelled' && (
        <View style={styles.buttonRow}>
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
    flexDirection: 'row',
  },
  headerLeft: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconWrapper: {
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    padding: 8,
    borderRadius: BORDER_RADIUS.md,
  },
  headerText: {
    marginStart: 12,
  },
  serviceName: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'auto',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'auto',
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
    flexDirection: 'row',
  },
  infoItem: {
    alignItems: 'center',
    marginBottom: 8,
    marginEnd: 24,
    flexDirection: 'row',
  },
  infoText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginStart: 8,
    textAlign: 'auto',
  },
  barberRow: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    flexDirection: 'row',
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
    marginStart: 8,
    textAlign: 'auto',
  },
  barberValue: {
    color: COLORS.text,
  },
  buttonRow: {
    gap: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
  },
  flex1: { flex: 1 },
});
