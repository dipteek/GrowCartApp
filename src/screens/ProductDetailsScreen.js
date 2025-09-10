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
import Icon from 'react-native-vector-icons/Ionicons';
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
        <Icon key={`full-${i}`} name="star" size={24} color="#000000" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon key="half" name="star-half" size={24} color="#000000" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="star-outline" size={24} color="#000000" />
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
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar backgroundColor="#FFEDE8" barStyle="dark-content" />
      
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
          <Icon name="bag-outline" size={24} color="#070707" />
        </TouchableOpacity>
      </View>

      {/* View Similar Button */}
      <TouchableOpacity style={styles.viewSimilarButton}>
        <Text style={styles.viewSimilarText}>View Similar</Text>
      </TouchableOpacity>

      {/* Share Button */}
      <TouchableOpacity style={styles.shareButton}>
        <Icon name="share-outline" size={24} color="#4B4B4B" />
      </TouchableOpacity>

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

        {/* Price and Add to Bag */}
        <View style={styles.priceContainer}>
          <View>
            <Text style={styles.currentPrice}>${product.price}</Text>
            <Text style={styles.originalPrice}>
              ${(product.price * 1.2).toFixed(2)}
            </Text>
          </View>
          
          <TouchableOpacity style={styles.addToBagButton} onPress={handleAddToBag}>
            <Text style={styles.addToBagText}>Add to Bag</Text>
          </TouchableOpacity>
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
        
        <View style={styles.verticalDivider} />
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
                {renderStars(review.rating).slice(0, 5).map((star, index) => (
                  <View key={index} style={{transform: [{scale: 0.8}]}}>
                    {star}
                  </View>
                ))}
              </View>
            </View>
            
            <Text style={styles.reviewComment}>{review.comment}</Text>
          </View>
        ))}
      </View>
      
      <View style={{height: 100}} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEDE8',
  },
  imageContainer: {
    position: 'relative',
    marginHorizontal: 21,
    marginTop: 57,
    height: 427,
    borderRadius: 16,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerIcon: {
    position: 'absolute',
    width: 38,
    height: 38,
    backgroundColor: '#FFEDE8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    top: 20,
  },
  backButton: {
    left: 22,
  },
  cartButton: {
    right: 22,
  },
  viewSimilarButton: {
    marginTop: 16,
    marginLeft: 21,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#B84953',
    borderRadius: 99,
    alignSelf: 'flex-start',
  },
  viewSimilarText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#B84953',
    letterSpacing: 0.02,
  },
});

export default ProductDetailsScreen;