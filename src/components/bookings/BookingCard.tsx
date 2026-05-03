import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, Clock, Scissors } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BORDER_RADIUS } from '../../constants/theme';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { useTheme } from '../common/ThemeProvider';

interface BookingCardProps {
  item: any;
  isUpcoming: boolean;
  onCancel: (id: string) => void;
  isCancelling: boolean;
}

export const BookingCard = ({ item, isUpcoming, onCancel, isCancelling }: BookingCardProps) => {
  const { t, i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const themedStyles = getThemedStyles(COLORS);

  const statusStyle = item.status === 'confirmed' ? themedStyles.statusConfirmed : 
                     item.status === 'pending' ? themedStyles.statusPending :
                     item.status === 'cancelled' ? themedStyles.statusCancelled : 
                     item.status === 'completed' ? themedStyles.statusCompleted : themedStyles.statusMuted;

  return (
    <Card style={themedStyles.card} glass={isUpcoming}>
      <View style={themedStyles.cardHeader}>
        <View style={themedStyles.headerLeft}>
          <View style={themedStyles.iconWrapper}>
            <Scissors color={COLORS.primary} size={18} />
          </View>
          <View style={themedStyles.headerText}>
            <Text style={themedStyles.serviceName}>
              {item.services?.name}
            </Text>
            <Text style={[themedStyles.statusText, statusStyle]}>
              {t(`bookings.card.status.${item.status}`)}
            </Text>
          </View>
        </View>
        <Text style={themedStyles.price}>
          {item.services?.price} {t("currency")}
        </Text>
      </View>

      <View style={themedStyles.infoContainer}>
        <View style={themedStyles.infoItem}>
          <Calendar size={14} color={COLORS.muted} />
          <Text style={themedStyles.infoText}>
            {format(parseISO(item.date), 'EEE, MMM d', { locale: dateLocale })}
          </Text>
        </View>
        <View style={themedStyles.infoItem}>
          <Clock size={14} color={COLORS.muted} />
          <Text style={themedStyles.infoText}>
            {item.time.slice(0, 5)}
          </Text>
        </View>
      </View>

      <View style={themedStyles.barberRow}>
        <View style={themedStyles.avatar}>
          <Text style={themedStyles.avatarText}>{item.barbers?.name[0]}</Text>
        </View>
        <Text style={themedStyles.barberLabel}>
          {t('bookings.card.barber')}{' '}
          <Text style={themedStyles.barberValue}>{item.barbers?.name}</Text>
        </Text>
      </View>

      {isUpcoming && item.status !== 'cancelled' && (
        <View style={themedStyles.buttonRow}>
          <Button 
            title={t('bookings.card.reschedule')} 
            variant="outline" 
            size="sm" 
            style={themedStyles.flex1}
            onPress={() => {}} 
          />
          <Button 
            title={t('bookings.card.cancel')} 
            variant="secondary" 
            size="sm" 
            style={themedStyles.flex1}
            onPress={() => onCancel(item.id)}
            loading={isCancelling}
          />
        </View>
      )}
    </Card>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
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
    borderTopColor: COLORS.border,
    flexDirection: 'row',
  },
  flex1: { flex: 1 },
});
