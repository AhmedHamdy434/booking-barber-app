import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, Clock } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { BORDER_RADIUS } from '../../constants/theme';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { useTheme } from '../common/ThemeProvider';

interface UpcomingSessionsProps {
  bookings: any[];
  onSeeAll: () => void;
}

export const UpcomingSessions = ({ bookings, onSeeAll }: UpcomingSessionsProps) => {
  const { t, i18n } = useTranslation();
  const { currentTheme: COLORS } = useTheme();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const themedStyles = getThemedStyles(COLORS);

  const renderBookingCard = ({ item }: { item: any }) => (
    <Card style={themedStyles.bookingCard} glass>
      <View style={themedStyles.cardHeader}>
        <View style={themedStyles.serviceBadge}>
          <Text style={themedStyles.serviceText}>{item.services?.name}</Text>
        </View>
        <Text style={themedStyles.dateSmall}>
          {format(parseISO(item.created_at), 'MMM d', { locale: dateLocale })}
        </Text>
      </View>
      
      <View style={themedStyles.infoRow}>
        <Calendar size={14} color={COLORS.muted} />
        <Text style={themedStyles.infoText}>
          {format(parseISO(item.date), 'EEEE, MMM do', { locale: dateLocale })}
        </Text>
      </View>
      
      <View style={themedStyles.infoRow}>
        <Clock size={14} color={COLORS.muted} />
        <Text style={themedStyles.infoText}>
          {item.time.slice(0, 5)}
        </Text>
      </View>

      <View style={themedStyles.cardFooter}>
        <View style={themedStyles.avatar}>
          <Text style={themedStyles.avatarText}>{item.barbers?.name[0]}</Text>
        </View>
        <Text style={themedStyles.barberName}>
          {item.barbers?.name}
        </Text>
      </View>
    </Card>
  );

  return (
    <View style={themedStyles.section}>
      <View style={themedStyles.sectionHeader}>
        <Text style={themedStyles.sectionTitle}>
          {t('home.upcoming.title')}
        </Text>
        {bookings.length > 0 && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={themedStyles.seeAll}>{t('home.upcoming.see_all')}</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {bookings.length > 0 ? (
        <FlatList
          data={bookings}
          renderItem={renderBookingCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={themedStyles.flatListContent}
        />
      ) : (
        <View style={themedStyles.emptyContainer}>
          <Card style={themedStyles.emptyCard}>
            <Calendar size={32} color={COLORS.muted} style={themedStyles.mb8} />
            <Text style={[themedStyles.emptyText, { textAlign: 'center' }]}>
              {t('home.upcoming.no_bookings')}
            </Text>
          </Card>
        </View>
      )}
    </View>
  );
};


const getThemedStyles = (COLORS: any) => StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexDirection: 'row',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  flatListContent: {
    paddingStart: 24,
    paddingEnd: 8,
  },
  bookingCard: {
    width: 288,
    marginEnd: 16,
  },
  cardHeader: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    flexDirection: 'row',
  },
  serviceBadge: {
    backgroundColor: 'rgba(197, 160, 89, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  serviceText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  dateSmall: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  infoRow: {
    alignItems: 'center',
    marginBottom: 8,
    flexDirection: 'row',
  },
  infoText: {
    color: COLORS.text,
    fontSize: 14,
    marginStart: 8,
  },
  cardFooter: {
    marginTop: 16,
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.cardLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  barberName: {
    color: COLORS.text,
    fontSize: 14,
    marginStart: 8,
  },
  emptyContainer: {
    paddingHorizontal: 24,
  },
  emptyCard: {
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: 'transparent',
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.textMuted,
  },
  mb8: {
    marginBottom: 8,
  },
});
