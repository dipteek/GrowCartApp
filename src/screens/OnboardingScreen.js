
import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const OnboardingScreen = ({navigation}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFEDE8" barStyle="dark-content" />
      
      {/* Background Image */}
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        }}
        style={styles.backgroundImage}
        imageStyle={styles.imageStyle}>
        
        {/* Gradient Overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(200, 167, 162, 0.8)', '#C9A7A2']}
          style={styles.gradientOverlay}
          locations={[0.4, 0.7, 1]}
        />
      </ImageBackground>

      {/* Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}],
          },
        ]}>
        <Text style={styles.brandName}>Viorra</Text>
        <Text style={styles.tagline}>Your Beauty, Delivered.</Text>
        
        <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        
        {/* Loading Indicator */}
        <View style={styles.loadingContainer}>
          <View style={styles.loadingTrack}>
            <View style={styles.loadingProgress} />
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFEDE8',
  },
  backgroundImage: {
    width: '100%',
    height: '75%',
    position: 'absolute',
    top: 0,
  },
  imageStyle: {
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
  },
  content: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  brandName: {
    fontFamily: 'Italiana-Regular',
    fontSize: 60,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: -0.32,
  },
  tagline: {
    fontFamily: 'Inter-Light',
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    letterSpacing: -0.32,
  },
  getStartedButton: {
    backgroundColor: '#B84953',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    minWidth: 195,
    alignItems: 'center',
    marginBottom: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.32,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingTrack: {
    width: 172,
    height: 11,
    backgroundColor: '#D5C0BA',
    borderRadius: 24,
    overflow: 'hidden',
  },
  loadingProgress: {
    width: 76,
    height: '100%',
    backgroundColor: '#F3E2DD',
    borderRadius: 24,
  },
});

export default OnboardingScreen;