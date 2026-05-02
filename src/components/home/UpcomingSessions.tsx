import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, Clock } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../ui/Card';
import { COLORS, BORDER_RADIUS } from '../../constants/theme';
import { format, parseISO } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

interface UpcomingSessionsProps {
  bookings: any[];
  onSeeAll: () => void;
}

export const UpcomingSessions = ({ bookings, onSeeAll }: UpcomingSessionsProps) => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === 'ar' ? ar : enUS;

  const renderBookingCard = ({ item }: { item: any }) => (
    <Card style={styles.bookingCard} glass>
      <View style={styles.cardHeader}>
        <View style={styles.serviceBadge}>
          <Text style={styles.serviceText}>{item.services?.name}</Text>
        </View>
        <Text style={styles.dateSmall}>
          {format(parseISO(item.created_at), 'MMM d', { locale: dateLocale })}
        </Text>
      </View>
      
      <View style={styles.infoRow}>
        <Calendar size={14} color="#737373" />
        <Text style={styles.infoText}>
          {format(parseISO(item.date), 'EEEE, MMM do', { locale: dateLocale })}
        </Text>
      </View>
      
      <View style={styles.infoRow}>
        <Clock size={14} color="#737373" />
        <Text style={styles.infoText}>
          {item.time.slice(0, 5)}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.barbers?.name[0]}</Text>
        </View>
        <Text style={styles.barberName}>
          {item.barbers?.name}
        </Text>
      </View>
    </Card>
  );

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {t('home.upcoming.title')}
        </Text>
        {bookings.length > 0 && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>{t('home.upcoming.see_all')}</Text>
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
          contentContainerStyle={styles.flatListContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Card style={styles.emptyCard}>
            <Calendar size={32} color="#737373" style={styles.mb8} />
            <Text style={[styles.emptyText, { textAlign: 'center' }]}>
              {t('home.upcoming.no_bookings')}
            </Text>
          </Card>
        </View>
      )}
    </View>
  );
};


const styles = StyleSheet.create({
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
