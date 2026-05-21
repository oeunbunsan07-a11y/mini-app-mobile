import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  StyleSheet,
  View
} from 'react-native';
import AppText from '../app-text';

type TodoCardProps = {
  item: {
    _id: string;
    userId: string;
    title: string;
    description: string;
    status: string;
    priority: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
};

export default function TodoCard({
  item,
}: TodoCardProps) {

  const priorityColor =
    item.priority === 'high'
      ? '#EF4444'
      : item.priority === 'medium'
      ? '#F59E0B'
      : '#22C55E';

  const statusColor =
    item.status === 'completed'
      ? '#22C55E'
      : item.status === 'pending'
      ? '#F59E0B'
      : '#3B82F6';

  return (
    <View style={styles.card}>

      {/* Top Image */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200',
        }}
        style={styles.image}
      />

      {/* Content */}
      <View style={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <AppText style={styles.title}>
            {item.title}
          </AppText>

          <View
            style={[
              styles.priorityBadge,
              {
                backgroundColor: priorityColor,
              },
            ]}
          >
            <AppText style={styles.badgeText}>
              {item.priority.toUpperCase()}
            </AppText>
          </View>
        </View>

        {/* Description */}
        <AppText style={styles.description}>
          {item.description}
        </AppText>

        {/* Status */}
        <View style={styles.row}>
          <Ionicons
            name="checkmark-done-circle"
            size={18}
            color={statusColor}
          />

          <AppText
            style={[
              styles.statusText,
              {
                color: statusColor,
              },
            ]}
          >
            {item.status}
          </AppText>
        </View>

        {/* Dates */}
        <View style={styles.metaContainer}>

          <View style={styles.metaRow}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={18}
              color="#64748B"
            />

            <AppText style={styles.metaText}>
              Created:{' '}
              {new Date(
                item.createdAt
              ).toLocaleDateString()}
            </AppText>
          </View>

          <View style={styles.metaRow}>
            <Ionicons
              name="time-outline"
              size={18}
              color="#64748B"
            />

            <AppText style={styles.metaText}>
              Updated:{' '}
              {new Date(
                item.updatedAt
              ).toLocaleDateString()}
            </AppText>
          </View>

        </View>

        {/* Footer */}
        <View style={styles.footer}>

          <View style={styles.userContainer}>
            <Ionicons
              name="person-circle-outline"
              size={20}
              color="#64748B"
            />

            <AppText style={styles.userText}>
              {item.userId.slice(0, 10)}...
            </AppText>
          </View>

          <AppText style={styles.version}>
            v{item.__v}
          </AppText>

        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    overflow: 'hidden',
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,

    elevation: 6,
  },

  image: {
    width: '100%',
    height: 180,
  },

  content: {
    padding: 18,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    color: '#0F172A',
    flex: 1,
  },

  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  description: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 24,
    color: '#475569',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  statusText: {
    marginLeft: 8,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  metaContainer: {
    marginTop: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 14,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  metaText: {
    marginLeft: 10,
    color: '#475569',
    fontSize: 14,
  },

  footer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  userText: {
    marginLeft: 6,
    color: '#64748B',
    fontSize: 13,
  },

  version: {
    color: '#94A3B8',
    fontWeight: '600',
  },
});
