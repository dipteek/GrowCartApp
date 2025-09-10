import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from '@react-native-vector-icons/ionicons';
const WishlistScreen = ({navigation}) => {
  // Mock wishlist data - in real app, this would come from context/redux
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: 'Essence Mascara',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      title: 'Powder Canister',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      title: 'Eyeshadow Palette',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ]);

  const removeFromWishlist = (id) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const WishlistItem = ({item}) => (
    <View style={styles.wishlistItem}>
      <Image source={{uri: item.image}} style={styles.productImage} />
      
      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.productPrice}>${item.price}</Text>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFromWishlist(item.id)}>
          <Icon name="heart" size={24} color="#B84953" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.addToBagButton}>
          <Text style={styles.addToBagText}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const EmptyWishlist = () => (
    <View style={styles.emptyContainer}>
      <Icon name="heart-outline" size={64} color="#B84953" />
      <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
      <Text style={styles.emptyDescription}>
        Start adding products you love to see them here!
      </Text>
      <TouchableOpacity
        style={styles.shopNowButton}
        onPress={() => navigation.navigate('Home')}>
        <Text style={styles.shopNowText}>Shop Now</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFEDE8" barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        {wishlistItems.length > 0 && (
          <Text style={styles.itemCount}>
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
          </Text>
        )}
      </View>

      {wishlistItems.length === 0 ? (
        <EmptyWishlist />
      ) : (
        <FlatList
          data={wishlistItems}
          renderItem={({item}) => <WishlistItem item={item} />}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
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
    paddingBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 28,
    color: '#070707',
    marginBottom: 8,
  },
  itemCount: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#636363',
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  wishlistItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: '#000000',
    marginBottom: 8,
    letterSpacing: -0.32,
  },
  productPrice: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: '#B84953',
    letterSpacing: -0.32,
  },
  actions: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 16,
  },
  removeButton: {
    padding: 8,
  },
  addToBagButton: {
    backgroundColor: '#B84953',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 8,
  },
  addToBagText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#FFFFFF',
    letterSpacing: 0.02,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 24,
    color: '#070707',
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#636363',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  shopNowButton: {
    backgroundColor: '#B84953',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  shopNowText: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    color: '#FFFFFF',
    letterSpacing: -0.32,
  },
});

export default WishlistScreen;