import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from '@react-native-vector-icons/ionicons';
import ProductCard from '../components/ProductCard';
import {getProducts} from '../services/api';

const HomeScreen = ({navigation}) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      
      // Filter for beauty/cosmetic products based on title and description
      const beautyProducts = data.products.filter(product => {
        const title = product.title.toLowerCase();
        const description = product.description.toLowerCase();
        
        return (
          title.includes('mascara') ||
          title.includes('lipstick') ||
          title.includes('foundation') ||
          title.includes('powder') ||
          title.includes('eyeshadow') ||
          title.includes('nail') ||
          title.includes('beauty') ||
          title.includes('cosmetic') ||
          description.includes('beauty') ||
          description.includes('makeup') ||
          description.includes('cosmetic')
        );
      });

      // If no beauty products found, use first 10 products as mock beauty products
      const finalProducts = beautyProducts.length > 0 ? beautyProducts : data.products.slice(0, 10);
      
      setProducts(finalProducts);
      setFilteredProducts(finalProducts);
    } catch (error) {
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    if (!searchQuery.trim()) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const renderProduct = ({item}) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('ProductDetails', {product: item})}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.brandName}>Viorra</Text>
        
        <View style={styles.iconContainer}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="notifications-outline" size={24} color="#4B4B4B" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="bag-outline" size={24} color="#4B4B4B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={19} color="#4B4B4B" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for all products"
          placeholderTextColor="#4B4B4B"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
    </View>
  );

  const renderSectionHeader = () => (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionTitle}>Best Products</Text>
        <Text style={styles.productCount}>{filteredProducts.length} products</Text>
      </View>
      
      <TouchableOpacity style={styles.filterButton}>
        <Text style={styles.filterText}>Apply Filter</Text>
        <Icon name="chevron-down-outline" size={16} color="#424242" />
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#B84953" />
        <Text style={styles.loadingText}>Loading Products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderSectionHeader()}
      
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEDE8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFEDE8',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#4B4B4B',
    fontFamily: 'Inter-Regular',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 0.4,
    borderBottomColor: '#333333',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  brandName: {
    fontFamily: 'Italiana-Regular',
    fontSize: 30,
    color: '#B84953',
    letterSpacing: -0.32,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  iconButton: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 8,
    height: 8,
    backgroundColor: '#B84953',
    borderRadius: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 0.6,
    borderColor: '#8F8F8F',
    borderRadius: 24,
    paddingHorizontal: 18,
    height: 42,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: '#000000',
    fontFamily: 'Inter-Regular',
    letterSpacing: -0.32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 24,
    color: '#000000',
    letterSpacing: -0.32,
    marginBottom: 4,
  },
  productCount: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: '#636363',
    letterSpacing: -0.32,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  filterText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#424242',
    letterSpacing: 0.02,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  productList: {
    paddingBottom: 100,
  },
});

export default HomeScreen;