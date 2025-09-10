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
} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import {useCart} from '../context/CartContext';

const ProductDetailsScreen = ({navigation, route}) => {
  const {product} = route.params;
  const {addToCart} = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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
            // Navigate to cart/bag screen (to be implemented)
          },
        },
      ]
    );
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={`full-${i}`} name="star" size={16} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon key="half" name="star-half" size={16} color="#FFD700" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="star-outline" size={16} color="#D3D3D3" />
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
      avatar: null,
    },
    {
      id: 2,
      name: 'Lucas Gordon',
      email: 'lucas.gordon@gmail.com',
      rating: 3,
      comment: 'Very satisfied!',
      avatar: null,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#F5F5F5" barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{uri: product.thumbnail}} style={styles.productImage} />
          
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

        {/* Buttons Row */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.viewSimilarButton}>
            <Text style={styles.viewSimilarText}>View Similar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.shareButton}>
            <Icon name="share-outline" size={24} color="#4B4B4B" />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{product.title}</Text>
          <Text style={styles.productDescription}>{product.description}</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <View style={styles.starsContainer}>
              {renderStars(product.rating)}
            </View>
            <Text style={styles.ratingText}>{product.rating}/5</Text>
          </View>

          <View style={styles.divider} />

          {/* Seller Info */}
          <Text style={styles.sellerText}>Sold by : {product.brand || 'Essence'}</Text>

          {/* Price */}
          <View style={styles.priceSection}>
            <Text style={styles.currentPrice}>${product.price}</Text>
            <Text style={styles.originalPrice}>
              ${(product.price * 1.2).toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Highlights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          
          <View style={styles.highlightsGrid}>
            <View style={styles.highlightItem}>
              <Text style={styles.highlightLabel}>Width</Text>
              <Text style={styles.highlightValue}>15.14</Text>
            </View>
            
            <View style={styles.highlightItem}>
              <Text style={styles.highlightLabel}>Height</Text>
              <Text style={styles.highlightValue}>13.08</Text>
            </View>
            
            <View style={styles.highlightItem}>
              <Text style={styles.highlightLabel}>Warranty</Text>
              <Text style={styles.highlightValue}>1 week</Text>
            </View>
            
            <View style={styles.highlightItem}>
              <Text style={styles.highlightLabel}>Shipping</Text>
              <Text style={styles.highlightValue}>In 3-5 business days</Text>
            </View>
          </View>
          
          <View style={styles.sectionDivider} />
        </View>

        {/* Ratings & Reviews */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
          
          {mockReviews.map(review => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.avatar} />
                <View style={styles.reviewerInfo}>
                  <Text style={styles.reviewerName}>{review.name}</Text>
                  <Text style={styles.reviewerEmail}>{review.email}</Text>
                </View>
                
                <View style={styles.reviewStars}>
                  {renderStars(review.rating).slice(0, 5)}
                </View>
              </View>
              
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
        
        <View style={{height: 120}} />
      </ScrollView>

      {/* Fixed Add to Bag Button */}
      <View style={styles.fixedButtonContainer}>
        <TouchableOpacity style={styles.addToBagButton} onPress={handleAddToBag}>
          <Text style={styles.addToBagText}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  imageContainer: {
    position: 'relative',
    marginHorizontal: 20,
    marginTop: 60,
    height: 400,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FDE8E8',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  headerIcon: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    top: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    left: 16,
  },
  cartButton: {
    right: 16,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 16,
  },
  viewSimilarButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E91E63',
    borderRadius: 20,
  },
  viewSimilarText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#E91E63',
    letterSpacing: 0.02,
  },
  shareButton: {
    padding: 8,
  },
  productInfo: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  productTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#333333',
    marginBottom: 8,
    lineHeight: 24,
  },
  productDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
    lineHeight: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#333333',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 16,
  },
  sellerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentPrice: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#333333',
    marginRight: 12,
  },
  originalPrice: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#999999',
    textDecorationLine: 'line-through',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#333333',
    marginBottom: 16,
  },
  highlightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  highlightItem: {
    width: '48%',
    marginBottom: 16,
  },
  highlightLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  highlightValue: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#333333',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginTop: 8,
  },
  reviewCard: {
    marginBottom: 20,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    marginRight: 12,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#333333',
    marginBottom: 2,
  },
  reviewerEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#999999',
  },
  reviewStars: {
    flexDirection: 'row',
  },
  reviewComment: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginLeft: 52,
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addToBagButton: {
    backgroundColor: '#E91E63',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#E91E63',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addToBagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});

export default ProductDetailsScreen;