import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView, TextInput } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { ArrowLeft, Star, ThumbsUp, MessageCircle, Send } from 'lucide-react-native';
import BottomNavigationBar from 'app/navigationBar/BottomNavigationBar';

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  likes: number;
  comments: number;
  avatar: string;
}

const StarRating = ({ rating, size = 16 }: { rating: number; size?: number }) => {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          fill={star <= rating ? '#fbbf24' : 'none'}
          color={star <= rating ? '#fbbf24' : '#d1d5db'}
        />
      ))}
    </View>
  );
};

const ReviewItem = ({ review }: { review: Review }) => {
  return (
    <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 }}>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: review.avatar, marginRight: 12 }} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#111827', marginBottom: 4 }}>{review.name}</Text>
          <StarRating rating={review.rating} size={14} />
        </View>
      </View>
      <Text style={{ fontSize: 14, color: '#4b5563', lineHeight: 20, marginBottom: 12 }}>
        {review.comment}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <ThumbsUp size={16} color="#6b7280" />
          <Text style={{ fontSize: 13, color: '#6b7280' }}>{review.likes} Likes</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <MessageCircle size={16} color="#6b7280" />
          <Text style={{ fontSize: 13, color: '#6b7280' }}>{review.comments} Comments</Text>
        </View>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={{ fontSize: 13, color: '#6b7280' }}>Reply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ProjectOwner() {
  const router = useRouter();
  const [bottomNavActiveTab, setBottomNavActiveTab] = useState<'home' | 'wallet' | 'history' | 'profile'>('wallet');
  const [replyText, setReplyText] = useState('');

  const reviews: Review[] = [
    { id: 1, name: 'Amila Perera', rating: 4, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#fbbf24' },
    { id: 2, name: 'Udara Sampath', rating: 5, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#3b82f6' },
    { id: 3, name: 'Udara Sampath', rating: 4, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#3b82f6' },
    { id: 4, name: 'Udara Sampath', rating: 5, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#3b82f6' },
    { id: 5, name: 'Amila Perera', rating: 4, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#fbbf24' },
    { id: 6, name: 'Amila Perera', rating: 5, comment: 'Transparent reporting and timely ROI payouts', likes: 3, comments: 0, avatar: '#fbbf24' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <ScrollView style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <TouchableOpacity onPress={router.back} style={{ marginRight: 12 }}>
            <ArrowLeft size={24} color="#374151" />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>Project Owner</Text>
        </View>

        {/* Company Profile */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#1e40af', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Image 
                source={{ uri: 'https://via.placeholder.com/64' }}
                style={{ width: 64, height: 64, borderRadius: 32 }}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827', marginBottom: 2 }}>
                Cypso Hospitality
              </Text>
              <Text style={{ fontSize: 16, color: '#6b7280', marginBottom: 6 }}>
                (Private) Limited
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <StarRating rating={4} />
                <Text style={{ fontSize: 14, color: '#6b7280' }}>4.0</Text>
              </View>
            </View>
          </View>
          
          <Text style={{ fontSize: 14, color: '#374151', lineHeight: 20 }}>
            A registered tourism and hospitality company in Sri Lanka focused on sustainable, eco-luxury travel experiences. The organization emphasizes renewable energy integration and community-based development within the local tourism industry.
          </Text>
        </View>

        {/* Project/Source Details */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
            Project / Source Details
          </Text>
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Founded:</Text> 2020</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Registration No:</Text> BR2020/00987</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Headquarters:</Text> Colombo, Sri Lanka</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Business Type:</Text> Tourism & Hospitality</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Projects Completed:</Text> 6</Text>
            <Text style={{ fontSize: 14, color: '#4b5563', marginBottom: 6 }}>• <Text style={{ fontWeight: '600' }}>Ongoing Projects:</Text> 3</Text>
          </View>
        </View>

        {/* Community Engagement */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
            Community Engagement
          </Text>
          <Text style={{ fontSize: 14, color: '#374151', lineHeight: 20 }}>
            Cypso Hospitality actively collaborates with local farmers and artisans to supply materials and food products for their resort network. They've also partnered with renewable energy startups to promote clean energy usage in the hospitality sector.
          </Text>
        </View>

        {/* Company Vision */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
            Company Vision
          </Text>
          <Text style={{ fontSize: 14, color: '#374151', lineHeight: 20 }}>
            To position Sri Lanka as a global hub for eco-luxury travel while empowering local communities and ensuring environmental sustainability
          </Text>
        </View>

        {/* Documents Available */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 }}>
            Documents Available
          </Text>
          <View style={{ paddingLeft: 8 }}>
            <TouchableOpacity style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: '#2563eb', textDecorationLine: 'underline' }}>
                • Business Registration Certificate
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: '#2563eb', textDecorationLine: 'underline' }}>
                • Land Ownership Proof
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: '#2563eb', textDecorationLine: 'underline' }}>
                • Construction Plan
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: '#2563eb', textDecorationLine: 'underline' }}>
                • Feasibility Report
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Other Projects */}
        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 16 }}>
            Other Projects by this Owner
          </Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1, borderRadius: 12, overflow: 'hidden', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb' }}>
              <View style={{ position: 'relative' }}>
                <View style={{ width: '100%', height: 120, backgroundColor: '#93c5fd' }} />
                <View style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#1e40af', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>39%</Text>
                </View>
              </View>
              <View style={{ padding: 12 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
                  Ramp raises $500 million at $22.5 billion ...
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Star size={14} fill="#fbbf24" color="#fbbf24" />
                    <Text style={{ fontSize: 12, color: '#6b7280' }}>4.8</Text>
                  </View>
                  <Text style={{ fontSize: 12, color: '#111827', fontWeight: '600' }}>LKR 8,000,000</Text>
                </View>
              </View>
            </View>

            <View style={{ flex: 1, borderRadius: 12, overflow: 'hidden', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb' }}>
              <View style={{ position: 'relative' }}>
                <View style={{ width: '100%', height: 120, backgroundColor: '#86efac' }} />
                <View style={{ position: 'absolute', top: 8, right: 8, backgroundColor: '#1e40af', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>39%</Text>
                </View>
              </View>
              <View style={{ padding: 12 }}>
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
                  Ramp raises $500 million at $22.5 billion ...
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Star size={14} fill="#fbbf24" color="#fbbf24" />
                    <Text style={{ fontSize: 12, color: '#6b7280' }}>4.8</Text>
                  </View>
                  <Text style={{ fontSize: 12, color: '#111827', fontWeight: '600' }}>LKR 8,000,000</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Ratings & Reviews */}
        <View style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 16, paddingVertical: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827', marginBottom: 4 }}>
            Ratings & reviews <Text style={{ fontSize: 16, color: '#6b7280' }}>(128)</Text>
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <Text style={{ fontSize: 14, color: '#6b7280' }}>Average Rating :</Text>
            <StarRating rating={4} />
            <Text style={{ fontSize: 14, color: '#6b7280' }}>(4.0/5 based on 128 reviews)</Text>
          </View>

          <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 16 }}>
            Investor Feedback: :
          </Text>

          {reviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </View>

        {/* Reply Input */}
        <View style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 16, paddingBottom: 100 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#e5e7eb', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 4 }}>
            <TextInput
              style={{ flex: 1, fontSize: 14, color: '#374151', paddingVertical: 12 }}
              placeholder="Write a reply..."
              placeholderTextColor="#9ca3af"
              value={replyText}
              onChangeText={setReplyText}
            />
            <TouchableOpacity>
              <Send size={20} color="#1e40af" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigationBar activeTab={bottomNavActiveTab} setActiveTab={setBottomNavActiveTab} />
    </SafeAreaView>
  );
} 