import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  StatusBar,
} from 'react-native';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from '@react-native-vector-icons/ionicons';
import {useAuth} from '../context/AuthContext';

const LoginScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const {login} = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigation.replace('Main');
    } else {
      Alert.alert('Login Failed', result.error);
    }
  };

  const handleSocialLogin = (provider) => {
    Alert.alert('Coming Soon', `${provider} login will be available soon!`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar backgroundColor="#F1B0B0" barStyle="light-content" />
      
      {/* Header Background */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Hello Again!</Text>
        <Text style={styles.subtitleText}>Welcome back you've been missed.</Text>
      </View>

      {/* Form Container */}
      <View style={styles.formContainer}>
        {/* Email Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter your email Id"
            placeholderTextColor="#767676"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Icon name="mail-outline" size={19} color="rgba(55, 65, 81, 0.6)" style={styles.inputIcon} />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#767676"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}>
            <Icon
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#767676"
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot password</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginButton, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? 'Logging In...' : 'Log In'}
          </Text>
        </TouchableOpacity>

        

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Or Continue With</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social Login */}
        <View style={styles.socialContainer}>
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => handleSocialLogin('Google')}>
            <Icon name="logo-google" size={24} color="#4285F4" />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => handleSocialLogin('Apple')}>
            <Icon name="logo-apple" size={24} color="#000000" />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => handleSocialLogin('Facebook')}>
            <Icon name="logo-facebook" size={24} color="#1877F2" />
          </TouchableOpacity>

          
        </View>

        {/* Register Link */}
        <TouchableOpacity
          style={styles.registerLink}
          onPress={() => navigation.navigate('Register')}>
          <Text style={styles.registerText}>Not a Member?<Text style={{ color: '#B84953' }}> Register Now</Text></Text>
        </TouchableOpacity>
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
    backgroundColor: '#F1B0B0',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 42,
    borderBottomRightRadius: 42,
    alignItems: 'center',
  },
  welcomeText: {
    fontFamily: 'PlayfairDisplay-ExtraBold',
    fontSize: 34,
    color: '#B84953',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 0.02,
  },
  subtitleText: {
    fontFamily: 'Inter-Medium',
    fontSize: 26,
    color: '#AD7373',
    textAlign: 'center',
    lineHeight: 32,
    letterSpacing: 0.02,
  },
  formContainer: {
    paddingHorizontal: 27,
    paddingTop: 40,
  },
  inputContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: '#989696',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 18,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#000000',
    paddingRight: 50,
  },
  inputIcon: {
    position: 'absolute',
    right: 15,
    top: '50%',
    marginTop: -9.5,
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    top: '50%',
    marginTop: -10,
    padding: 5,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 40,
    marginTop: -8,
  },
  forgotPasswordText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#CC3D3D',
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#B84953',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 4,
    },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 24,
    color: '#FFFFFF',
    letterSpacing: -0.32,
  },
  registerLink: {
    alignSelf: 'center',
    marginBottom: 30,
    marginTop:38
  },
  registerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#6C6C6C',
    textAlign: 'center',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#6C6C6C',
  },
  dividerText: {
    marginHorizontal: 20,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#6C6C6C',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  socialButton: {
    backgroundColor: '#FFFFFF',
    width: 62,
    height: 62,
    borderRadius: 12,
    justifyContent: 'center',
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
});

export default LoginScreen;