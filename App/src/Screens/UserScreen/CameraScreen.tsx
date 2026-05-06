import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Platform,
  Animated,
} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useMicrophonePermission,
  useVideoOutput,
  type CameraRef,
  type RecordingFinishedReason,
} from 'react-native-vision-camera';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const SuccessModal = ({ onDone }: { onDone: () => void }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.6)' }]} />
      
      <Text style={styles.modalHeaderTop}>Interview Submitted</Text>

      <Animated.View style={[styles.modalCard, { transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.successIconCircle}>
          <Text style={styles.successCheck}>✓</Text>
        </View>

        <Text style={styles.modalTitle}>Great Job! Your{'\n'}interview is complete.</Text>
        
        <Text style={styles.modalSubtitle}>
          Your video has been successfully uploaded. Our AI is now analyzing your responses, body language, and tone to generate your profile score.
        </Text>

        <TouchableOpacity style={styles.doneBtn} onPress={onDone}>
          <Text style={styles.doneBtnText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
};

const CameraScreen = () => {
  const navigation = useNavigation();
  const [cameraPosition, setCameraPosition] = useState<'front' | 'back'>('front');
  const [torch, setTorch] = useState<'off' | 'on'>('off');
  const [showSuccess, setShowSuccess] = useState(false);

  const device = useCameraDevice(cameraPosition);
  const { hasPermission: hasCameraPermission, requestPermission: requestCameraPermission } = useCameraPermission();
  const { hasPermission: hasMicPermission, requestPermission: requestMicPermission } = useMicrophonePermission();

  const camera = useRef<CameraRef>(null);
  const videoOutput = useVideoOutput({ enableAudio: true });
  const recorderRef = useRef<any>(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    (async () => {
      if (!hasCameraPermission) await requestCameraPermission();
      if (!hasMicPermission) await requestMicPermission();
    })();
  }, []);

  useEffect(() => {
    if (isRecording && countdown > 0) {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      stopRecording();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, countdown]);

  const startRecording = async () => {
    try {
      const recorder = await videoOutput.createRecorder({});
      recorderRef.current = recorder;

      setIsRecording(true);
      setCountdown(30);

      await recorder.startRecording(
        (filePath: string, reason: RecordingFinishedReason) => {
          setIsRecording(false);
          console.log(`Recording finished: ${filePath}, reason: ${reason}`);
          setShowSuccess(true);
        },
        (error: Error) => {
          setIsRecording(false);
          console.error('Recording Error:', error);
        }
      );
    } catch (e) {
      setIsRecording(false);
      console.error('Start Recording Error:', e);
    }
  };

  const stopRecording = async () => {
    if (!recorderRef.current || !isRecording) return;
    try {
      await recorderRef.current.stopRecording();
    } catch (e) {
      console.error('Stop Recording Error:', e);
    }
    setIsRecording(false);
  };

  const flipCamera = () => {
    setTorch('off');
    setCameraPosition(prev => prev === 'front' ? 'back' : 'front');
  };

  const toggleFlash = () => {
    setTorch(prev => prev === 'off' ? 'on' : 'off');
  };

  if (!hasCameraPermission || !hasMicPermission) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Permissions required.</Text>
        <TouchableOpacity onPress={navigation.goBack} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!device) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="black" />
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        outputs={[videoOutput]}
        torchMode={torch}
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <TouchableOpacity onPress={navigation.goBack} style={styles.iconBtn}>
            <Text style={styles.iconText}>✕</Text>
          </TouchableOpacity>
          
          <View style={styles.timerContainer}>
            <View style={[styles.timerDot, isRecording && styles.timerDotActive]} />
            <Text style={styles.timerText}>00:{countdown < 10 ? `0${countdown}` : countdown}</Text>
          </View>

          {device.hasTorch ? (
            <TouchableOpacity onPress={toggleFlash} style={styles.iconBtn}>
              <Text style={styles.iconText}>{torch === 'on' ? '🔦' : '⚡'}</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ width: 44 }} />
          )}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity onPress={flipCamera} style={styles.iconBtn} disabled={isRecording}>
            <Text style={styles.iconText}>🔄</Text>
          </TouchableOpacity>

          {!isRecording ? (
            <TouchableOpacity onPress={startRecording} style={styles.recordBtn}>
              <View style={styles.recordBtnInner} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={stopRecording} style={styles.stopBtn}>
              <View style={styles.stopBtnInner} />
            </TouchableOpacity>
          )}

          <View style={{ width: 44 }} />
        </View>
      </View>

      {showSuccess && (
        <SuccessModal onDone={() => navigation.goBack()} />
      )}
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 60,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: 'white',
    fontSize: 20,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  timerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  timerDotActive: {
    backgroundColor: '#ff4444',
  },
  timerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  recordBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordBtnInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ff4444',
  },
  stopBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopBtnInner: {
    width: 30,
    height: 30,
    borderRadius: 4,
    backgroundColor: '#ff4444',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalHeaderTop: {
    position: 'absolute',
    top: 70,
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  modalCard: {
    width: width * 0.88,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  successIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#C5F132',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 10,
  },
  successCheck: {
    color: 'white',
    fontSize: 60,
    fontWeight: '300',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 32,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 10,
    opacity: 0.8,
  },
  doneBtn: {
    width: '100%',
    backgroundColor: 'black',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },
  doneBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
  },
  backBtn: {
    padding: 10,
    backgroundColor: '#0062FF',
    borderRadius: 8,
  },
  backBtnText: {
    color: 'white',
  },
});
