import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const AppleSignInScreen = ({ navigation }: { navigation: any }) => {
  const sheetAnim = useRef(new Animated.Value(300)).current;
  const bgFade = useRef(new Animated.Value(0)).current;
  const [emailOption, setEmailOption] = useState<'share' | 'hide'>('hide');

  useEffect(() => {
    Animated.parallel([
      Animated.timing(bgFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(sheetAnim, {
        toValue: 0,
        tension: 65,
        friction: 11,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(sheetAnim, {
        toValue: 400,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(bgFade, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => navigation.goBack());
  };

  const handleContinue = () => {
 
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

     
      <Animated.View style={[styles.bgWrapper, { opacity: bgFade }]}>
        <LinearGradient
          colors={[ '#60C8FF', '#1A9FE0']}
          locations={[0, 0.3, 0.65, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.gradient}
        >
     
          <View style={styles.topContent}>
            <View style={styles.iconBox}>
              <Text style={styles.iconText}>✦</Text>
            </View>
            <Text style={styles.heroTitle}>Join the{'\n'}Spotlight.</Text>
            <Text style={styles.heroSubtitle}>
              Enter your details to sync your AI{'\n'}progress across devices.
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.View
        style={[
          styles.sheet,
          { transform: [{ translateY: sheetAnim }] },
        ]}
      >
  
        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>Apple ID</Text>
          <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>

    
        <View style={styles.sheetBody}>
      
          <View style={styles.sheetIconWrapper}>
            <Text style={styles.sheetIcon}>✦</Text>
          </View>

      
          <Text style={styles.sheetDesc}>
            Create an account for AI Condi using your Apple ID
          </Text>
          <Text style={styles.sheetEmail}>"username@icloud.com"</Text>

     
          <View style={styles.fieldRow}>
            <View style={styles.fieldLeft}>
              <Text style={styles.fieldIcon}>👤</Text>
              <View>
                <Text style={styles.fieldLabel}>Name</Text>
                <Text style={styles.fieldValue}>Ria Arante</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Text style={styles.fieldClear}>✕</Text>
            </TouchableOpacity>
          </View>

       
          <View style={styles.emailOptionsBox}>
           
            <TouchableOpacity
              style={styles.emailOptionRow}
              onPress={() => setEmailOption('share')}
              activeOpacity={0.7}
            >
              <View style={styles.emailOptionLeft}>
                <Text style={styles.fieldIcon}>✉️</Text>
                <View>
                  <Text style={styles.fieldLabel}>Share My Email</Text>
                  <Text style={styles.fieldValue}>username@icloud.com</Text>
                </View>
              </View>
              <View style={[
                styles.radioOuter,
                emailOption === 'share' && styles.radioOuterSelected,
              ]}>
                {emailOption === 'share' && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

        
            <TouchableOpacity
              style={styles.emailOptionRow}
              onPress={() => setEmailOption('hide')}
              activeOpacity={0.7}
            >
              <View style={styles.emailOptionLeft}>
                <View>
                  <Text style={styles.fieldLabel}>Hide my Email</Text>
                  <Text style={styles.fieldValue}>Forward To: username@icloud.com</Text>
                </View>
              </View>
              <View style={[
                styles.checkBox,
                emailOption === 'hide' && styles.checkBoxSelected,
              ]}>
                {emailOption === 'hide' && (
                  <Text style={styles.checkMark}>✓</Text>
                )}
              </View>
            </TouchableOpacity>
          </View>
        </View>

     
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default AppleSignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A9FE0',
  },
bgWrapper: {
    ...StyleSheet.absoluteFill,  
  },
  gradient: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 28,
  },
  topContent: {
    flex: 1
  },
  iconBox: {
    width: 48,
    height: 48,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  iconText: {
    fontSize: 20,
    color: 'white',
  },
  heroTitle: {
    fontSize: 44,
    fontWeight: '800',
    color: 'white',
    lineHeight: 52,
    letterSpacing: -1,
    marginBottom: 14,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 22,
  },

sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F2F2F7',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,        
    paddingHorizontal: 20,
    paddingBottom: 36,
    height: height * 0.58, 
  },sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: -20,

  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E0E0E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:-10
  },
  closeBtnText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
   
  },
  sheetBody: {
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sheetIcon: {
    fontSize: 26,
    color: '#1a1a1a',
  },
  sheetDesc: {
    fontSize: 13,
    color: '#444',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 4,
  },
  sheetEmail: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 20,
  },

  // Fields
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 14,
    width: '100%',
    marginBottom: 10,
  },
  fieldLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fieldIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  fieldValue: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  fieldClear: {
    fontSize: 12,
    color: '#aaa',
  },

  // Email Options
  emailOptionsBox: {
    backgroundColor: 'white',
    borderRadius: 12,
    width: '100%',
    overflow: 'hidden',
  },
  emailOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  emailOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 14,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#1A9FE0',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1A9FE0',
  },
  checkBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkBoxSelected: {
    backgroundColor: '#1A9FE0',
    borderColor: '#1A9FE0',
  },
  checkMark: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },

  continueBtn: {
    backgroundColor: '#1a1a1a',
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    width: '70%',
    alignSelf: "center"
  
    
  },
  continueBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});