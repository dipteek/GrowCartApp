import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from '@react-native-vector-icons/ionicons';
const OffersScreen = () => {
  const offers = [
    {
      id: 1,
      title: '50% OFF',
      description: 'On all beauty products',
      code: 'BEAUTY50',
      validUntil: '2024-12-31',
      color: '#FF6B6B',
    },
    {
      id: 2,
      title: 'Buy 2 Get 1',
      description: 'Free on makeup items',
      code: 'MAKEUP321',
      validUntil: '2024-12-25',
      color: '#4ECDC4',
    },
    {
      id: 3,
      title: 'Free Shipping',
      description: 'On orders above $50',
      code: 'FREESHIP',
      validUntil: '2024-12-20',
      color: '#45B7D1',
    },
  ];

  const OfferCard = ({offer}) => (
    <TouchableOpacity style={[styles.offerCard, {backgroundColor: offer.color}]}>
      <View style={styles.offerContent}>
        <Text style={styles.offerTitle}>{offer.title}</Text>
        <Text style={styles.offerDescription}>{offer.description}</Text>
        <Text style={styles.offerCode}>Code: {offer.code}</Text>
        <Text style={styles.validUntil}>Valid until: {offer.validUntil}</Text>
      </View>
      <Icon name="chevron-forward" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar backgroundColor="#FFEDE8" barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Special Offers</Text>
        <Text style={styles.headerSubtitle}>Exclusive deals just for you!</Text>
      </View>

      <View style={styles.offersContainer}>
        {offers.map(offer => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </View>

      <View style={styles.emptyState}>
        <Icon name="gift-outline" size={64} color="#B84953" />
        <Text style={styles.emptyTitle}>More offers coming soon!</Text>
        <Text style={styles.emptyDescription}>
          Keep checking back for amazing deals on your favorite beauty products.
        </Text>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    color: '#070707',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#636363',
    textAlign: 'center',
  },
  offersContainer: {
    paddingHorizontal: 24,
  },
  offerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  offerContent: {
    flex: 1,
  },
  offerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  offerDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  offerCode: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  validUntil: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 20,
    color: '#070707',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#636363',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default OffersScreen;