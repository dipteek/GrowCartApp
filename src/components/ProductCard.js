import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';

const ProductCard = ({product, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={{uri: product.thumbnail}} style={styles.image} />
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
      
      <TouchableOpacity style={styles.heartButton}>
        <Icon name="heart-outline" size={21.5} color="#636363" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: '48%',
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 152,
    borderRadius: 8,
    margin: 14,
    width: '100%' - 28,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  title: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#000000',
    letterSpacing: -0.32,
    marginBottom: 8,
  },
  price: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#4B4B4B',
    letterSpacing: -0.32,
  },
  heartButton: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: '#FFFFFF',
    width: 32,
    height: 28,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default ProductCard;