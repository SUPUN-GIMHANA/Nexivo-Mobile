import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface TopUpSuccessModalProps {
  visible: boolean;
  amount: string;
  onViewWallet: () => void;
  onMakeAnother: () => void;
}

export default function TopUpSuccessModal({ 
  visible, 
  amount, 
  onViewWallet, 
  onMakeAnother 
}: TopUpSuccessModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onViewWallet}
    >
      <View style={{ 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        alignItems: 'center',
        paddingHorizontal: 24
      }}>
        <View style={{ 
          backgroundColor: 'white', 
          borderRadius: 20, 
          paddingTop: 36,
          paddingBottom: 28,
          paddingHorizontal: 20,
          alignItems: 'center',
          width: '100%',
          maxWidth: 380,
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.15,
              shadowRadius: 12,
            },
            android: {
              elevation: 8,
            },
          }),
        }}>
          {/* Success Message */}
          <Text style={{ 
            fontSize: 20, 
            fontWeight: '700', 
            color: '#1a1a1a',
            marginBottom: 8,
            textAlign: 'center'
          }}>
            Top-Up Successful!
          </Text>

          <Text style={{ 
            fontSize: 15, 
            color: '#757575',
            textAlign: 'center',
            marginBottom: 32
          }}>
            Rs. {parseFloat(amount).toFixed(2)} has been added to your wallet
          </Text>

          {/* Buttons - Horizontal */}
          <View style={{ 
            width: '100%', 
            flexDirection: 'row', 
            gap: 12 
          }}>
            {/* View Wallet Button */}
            <TouchableOpacity
              onPress={onViewWallet}
              style={{
                flex: 0.85,
                backgroundColor: 'white',
                borderRadius: 10,
                paddingVertical: 14,
                alignItems: 'center',
                justifyContent: 'center',
                ...Platform.select({
                  ios: {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                  },
                  android: {
                    elevation: 3,
                  },
                }),
              }}
              activeOpacity={0.7}
            >
              <Text style={{ 
                color: '#2834A8', 
                fontSize: 14, 
                fontWeight: '600'
              }}>
                View Wallet
              </Text>
            </TouchableOpacity>

            {/* Make Another Top-Up Button with Gradient */}
            <TouchableOpacity
              onPress={onMakeAnother}
              style={{
                flex: 1.15,
                overflow: 'hidden',
                borderRadius: 10,
                ...Platform.select({
                  ios: {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                  },
                  android: {
                    elevation: 3,
                  },
                }),
              }}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={['#112486', '#4B60CE']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 10
                }}
              >
                <Text 
                  style={{ 
                    color: 'white', 
                    fontSize: 14, 
                    fontWeight: '600',
                    textAlign: 'center'
                  }}
                  numberOfLines={1}
                  adjustsFontSizeToFit={true}
                  minimumFontScale={0.85}
                >
                  Make another Top-up
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}