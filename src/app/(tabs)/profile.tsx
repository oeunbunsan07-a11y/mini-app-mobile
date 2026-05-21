import { authService } from '@/apis/services/auth-service';
import AppText from '@/components/customs/app-text';
import { useLoading } from '@/contexts/loading-context';
import { tokenStorage } from '@/storages';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Button } from 'react-native-paper';

export default function ProfileScreen() {
  const [user, setUser]: any = useState();
  const { setIsLoading } = useLoading();

  useEffect(() => {
    loadeProfileUser();
  }, []);

  const loadeProfileUser = async () => {
    try {
      setIsLoading(true);
      const res = await authService.getProfile();
      setUser(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }


  return (
    <View>
      <View>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: 'https://i.pravatar.cc/300',
            }}
            style={styles.avatar}
          />

          <View style={styles.verifyBadge}>
            <Ionicons
              name={
                user?.isEmailVerified
                  ? 'checkmark-circle'
                  : 'close-circle'
              }
              size={24}
              color={
                user?.isEmailVerified
                  ? '#22C55E'
                  : '#EF4444'
              }
            />
          </View>
        </View>

        {/* Name */}
        <Text style={styles.name}>
          {user?.name}
        </Text>

        {/* Role */}
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>
            {user?.role.toUpperCase()}
          </Text>
        </View>

        {/* Info Card */}
        <View style={styles.infoContainer}>

          <View style={styles.infoRow}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#64748B"
            />

            <Text style={styles.infoText}>
              {user?.email}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="finger-print-outline"
              size={20}
              color="#64748B"
            />

            <Text style={styles.infoText}>
              {user?.id}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name={
                user?.isEmailVerified
                  ? 'shield-checkmark-outline'
                  : 'alert-circle-outline'
              }
              size={20}
              color="#64748B"
            />

            <Text style={styles.infoText}>
              {user?.isEmailVerified
                ? 'Email Verified'
                : 'Email Not Verified'}
            </Text>
          </View>

        </View>
      </View>

      <Button mode="contained" onPress={() => {
        tokenStorage.clear();
        router.replace("/log-in");
      }}>
        <AppText style={{ color : "white" }}>{"ចាកចេញ"}</AppText>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  verifyBadge: {
    position: 'absolute',
    bottom: 0,
    right: 105,
    backgroundColor: '#FFFFFF',
    borderRadius: 50,
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },

  roleBadge: {
    alignSelf: 'center',
    marginTop: 10,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
  },

  roleText: {
    color: '#2563EB',
    fontWeight: '700',
    fontSize: 12,
  },

  infoContainer: {
    marginTop: 30,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    marginLeft: 12,
    fontSize: 15,
    color: '#334155',
    flex: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 16,
  },
});
