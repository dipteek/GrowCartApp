import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import {useAuth} from '../context/AuthContext';
import { useIsFocused } from '@react-navigation/native';

const ProfileScreen = ({navigation}) => {
  const {user, logout} = useAuth();
    const isFocused = useIsFocused();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.reset({
              index: 0,
              routes: [{name: 'Onboarding'}],
            });
          },
        },
      ]
    );
  };

//   const handleMenuPress = (item) => {
//     Alert.alert('Coming Soon', `${item} feature will be available soon!`);
    
//   };

   const handleMenuPress = (item) => {
    if (isFocused) {
      Alert.alert('Coming Soon', `${item} feature will be available soon!`);
    }
  };


  const MenuItem = ({icon, title, subtitle, onPress, isLogout = false}) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Icon
        name={icon}
        size={24}
        color={isLogout ? '#FF3B30' : '#4B4B4B'}
        style={styles.menuIcon}
      />
      
      <View style={styles.menuContent}>
        <Text style={[styles.menuTitle, isLogout && styles.logoutText]}>
          {title}
        </Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      
      {!isLogout && (
        <Icon name="chevron-forward" size={12} color="#4B4B4B" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar backgroundColor="#FFEDE8" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="menu" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      {/* User Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {user?.avatar ? (
            <Image source={{uri: user.avatar}} style={styles.avatarImage} />
          ) : (
            <Icon name="person" size={30} color="#999" />
          )}
        </View>
        
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || 'Olivia'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'olivia@gmail.com'}</Text>
        </View>
        
        <TouchableOpacity>
          <Icon name="create-outline" size={24} color="#4B4B4B" />
        </TouchableOpacity>
      </View>

      {/* Menu Sections */}
      <View style={styles.menuSection}>
        <MenuItem
          icon="location-outline"
          title="Address"
          subtitle="Manage your saved address"
          onPress={() => handleMenuPress('Address')}
        />
        <MenuItem
          icon="time-outline"
          title="Order History"
          subtitle="View your past orders"
          onPress={() => handleMenuPress('Order History')}
        />
        <MenuItem
          icon="language-outline"
          title="Language"
          onPress={() => handleMenuPress('Language')}
        />
        <MenuItem
          icon="notifications-outline"
          title="Notifications"
          onPress={() => handleMenuPress('Notifications')}
        />
      </View>

      <View style={styles.menuSection}>
        <MenuItem
          icon="mail-outline"
          title="Contact Us"
          onPress={() => handleMenuPress('Contact Us')}
        />
        <MenuItem
          icon="help-circle-outline"
          title="Get Help"
          onPress={() => handleMenuPress('Get Help')}
        />
        <MenuItem
          icon="document-text-outline"
          title="Privacy Policy"
          onPress={() => handleMenuPress('Privacy Policy')}
        />
        <MenuItem
          icon="reader-outline"
          title="Terms and Conditions"
          onPress={() => handleMenuPress('Terms and Conditions')}
        />
        <MenuItem
          icon="log-out-outline"
          title="Log Out"
          onPress={handleLogout}
          isLogout={true}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEDE8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 28,
    color: '#070707',
  },
  menuButton: {
    backgroundColor: '#FFFFFF',
    width: 44,
    height: 43,
    borderRadius: 99,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 22,
    marginBottom: 16,
    padding: 24,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    backgroundColor: '#D9D9D9',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Inter-Regular',
    fontSize: 20,
    color: '#070707',
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#070707',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 22,
    marginBottom: 16,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#070707',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#7D7D7D',
    letterSpacing: 0.02,
  },
  logoutText: {
    color: '#FF3B30',
  },
});

export default ProfileScreen;