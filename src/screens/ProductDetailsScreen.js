import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Alert,
  SafeAreaView,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from '@react-native-vector-icons/ionicons';
import {useCart} from '../context/CartContext';

const ProductDetailsScreen = ({navigation, route}) => {
  const {product} = route.params;
  const {addToCart} = useCart();

  const handleAddToBag = () => {
    addToCart(product);
    Alert.alert(
      'Added to Bag',
      `${product.title} has been added to your bag!`,
      [
        {
          text: 'Continue Shopping',
          style: 'cancel',
        },
        {
          text: 'View Bag',
          onPress: () => {
            // Navigate to cart/bag screen
          },
        },
      ]
    );
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={`full-${i}`} name="star" size={20} color="#000000" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon key="half" name="star-half" size={20} color="#000000" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="star-outline" size={20} color="#000000" />
      );
    }

    return stars;
  };

  const mockReviews = [
    {
      id: 1,
      name: 'Eleanor Collins',
      email: 'eleanor.collins@gmail.com',
      rating: 2,
      comment: 'Would not recommend...',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Lucas Gordon',
      email: 'lucas.gordon@gmail.com',
      rating: 3,
      comment: 'Very satisfied!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#F5E6E0" barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image 
            source={{
              uri: product.thumbnail || 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png'
            }} 
            style={styles.productImage} 
            resizeMode="contain"
          />
          
          {/* Header Icons */}
          <TouchableOpacity
            style={[styles.headerIcon, styles.backButton]}
            onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={24} color="#000000" />
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.headerIcon, styles.cartButton]}>
            <Icon name="bag-outline" size={24} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.viewSimilarButton}>
            <Text style={styles.viewSimilarText}>View Similar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shareButton}>
            <Icon name="share-outline" size={24} color="#666666" />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>
            {product.title || 'Essence Mascara Lash Princess'}
          </Text>
          
          <Text style={styles.productDescription}>
            {product.description || 'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long lasting and cruelty free formula'}
          </Text>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <View style={styles.starsContainer}>
              {renderStars(product.rating || 2.56)}
            </View>
            <Text style={styles.ratingText}>{product.rating || '2.56'}/5</Text>
          </View>

          <View style={styles.divider} />

          {/* Seller Info */}
          <Text style={styles.sellerText}>Sold by : {product.brand || 'Essence'}</Text>

          {/* Price Section */}
          <View style={styles.priceSection}>
            <View style={styles.priceContainer}>
              <Text style={styles.currentPrice}>${product.price || '9.99'}</Text>
              <Text style={styles.originalPrice}>
                ${((product.price || 9.99) * 1.05).toFixed(2)}
              </Text>
            </View>
            
            <TouchableOpacity style={styles.addToBagButton} onPress={handleAddToBag}>
              <Text style={styles.addToBagText}>Add to Bag</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Highlights Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          
          <View style={styles.highlightsGrid}>
            <View style={styles.highlightColumn}>
              <View style={styles.highlightItem}>
                <Text style={styles.highlightLabel}>Width</Text>
                <Text style={styles.highlightValue}>15.14</Text>
              </View>
              
              <View style={styles.highlightItem}>
                <Text style={styles.highlightLabel}>Warranty</Text>
                <Text style={styles.highlightValue}>1 week</Text>
              </View>
            </View>
            
            <View style={styles.verticalDivider} />
            
            <View style={styles.highlightColumn}>
              <View style={styles.highlightItem}>
                <Text style={styles.highlightLabel}>Height</Text>
                <Text style={styles.highlightValue}>13.08</Text>
              </View>
              
              <View style={styles.highlightItem}>
                <Text style={styles.highlightLabel}>Shipping</Text>
                <Text style={styles.highlightValue}>In 3-5 business days</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Ratings & Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
          
          {mockReviews.map(review => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image 
                  source={{uri: review.avatar}} 
                  style={styles.avatar}
                  defaultSource={require('../assets/img.jpg')} // Add a default avatar
                />
                <View style={styles.reviewerInfo}>
                  <Text style={styles.reviewerName}>{review.name}</Text>
                  <Text style={styles.reviewerEmail}>{review.email}</Text>
                </View>
                
                <View style={styles.reviewStars}>
                  {renderStars(review.rating)}
                </View>
              </View>
              
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
        
        <View style={{height: 50}} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6E0',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  
  // Product Image
  imageContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    height: 400,
    borderRadius: 20,
    backgroundColor: '#E8C5D1',
    overflow: 'hidden',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  headerIcon: {
    position: 'absolute',
    width: 44,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    top: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    left: 20,
  },
  cartButton: {
    right: 20,
  },
  
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  viewSimilarButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#C47882',
    borderRadius: 25,
    backgroundColor: 'transparent',
  },
  viewSimilarText: {
    fontSize: 14,
    color: '#C47882',
    fontWeight: '500',
  },
  shareButton: {
    padding: 10,
    borderRadius: 20,
  },
  
  // Product Info
  productInfo: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    lineHeight: 32,
  },
  productDescription: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    marginBottom: 20,
  },
  
  // Rating
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 10,
  },
  ratingText: {
    fontSize: 18,
    color: '#000000',
    fontWeight: '600',
  },
  
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 20,
  },
  
  sellerText: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 20,
  },
  
  // Price Section
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  priceContainer: {
    flexDirection: 'column',
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
  },
  originalPrice: {
    fontSize: 18,
    color: '#999999',
    textDecorationLine: 'line-through',
    marginTop: 4,
  },
  addToBagButton: {
    backgroundColor: '#B85450',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    minWidth: 140,
    alignItems: 'center',
  },
  addToBagText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  
  // Sections
  section: {
    marginHorizontal: 20,
    marginTop: 40,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
  },
  
  // Highlights
  highlightsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  highlightColumn: {
    flex: 1,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 20,
  },
  highlightItem: {
    marginBottom: 24,
  },
  highlightLabel: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '600',
    marginBottom: 4,
  },
  highlightValue: {
    fontSize: 16,
    color: '#666666',
  },
  
  // Reviews
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  reviewerEmail: {
    fontSize: 14,
    color: '#666666',
  },
  reviewStars: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 22,
  },
});

export default ProductDetailsScreen;