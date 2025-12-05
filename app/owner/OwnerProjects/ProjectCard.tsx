import * as React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { User, Hourglass, Check, X } from 'lucide-react-native';

type Project = {
  id: number | string;
  title: string;
  image?: string;
  investors?: number;
  amount?: string;
  progress?: number;
  status?: 'ongoing' | 'completed' | 'pending' | 'active' | string;
};

export default function ProjectCard({ project, onPress }: { project: Project; onPress?: () => void }) {
  const progress = project.progress ?? 0;
  const statusLower = (project.status ?? '').toString().toLowerCase();
  const statusBg = statusLower === 'ongoing' ? '#ffedd5' : statusLower === 'pending' ? '#fee2e2' : statusLower === 'completed' ? '#ecfdf5' : '#dbeafe';
  const statusTextColor = statusLower === 'ongoing' ? '#c2410c' : statusLower === 'pending' ? '#dc2626' : statusLower === 'completed' ? '#10b981' : '#1e3a8a';
  const progressColor = statusLower === 'completed' ? '#10b981' : statusLower === 'pending' ? '#ef4444' : '#f59e0b';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={{ marginBottom: 18 }}>
      <View style={{ backgroundColor: 'white', borderRadius: 12, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 }}>
        {/* Image */}
        {project.image ? (
          <Image source={{ uri: project.image }} style={{ width: '100%', height: 160 }} resizeMode="cover" />
        ) : (
          <View style={{ width: '100%', height: 160, backgroundColor: '#e5e7eb' }} />
        )}

        {/* Content */}
        <View style={{ padding: 14 }}>
          <Text numberOfLines={2} style={{ fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 8, lineHeight: 20 }}>{project.title}</Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <User size={14} color="#f59e0b" style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 13, color: '#6b7280' }}>{project.investors ?? 0} Investors</Text>
            </View>

            <Text style={{ fontSize: 13, fontWeight: '700', color: '#111827' }}>{project.amount ?? 'LKR 0'}</Text>
          </View>

          {/* Progress bar */}
          <View style={{ height: 8, backgroundColor: '#f3f4f6', borderRadius: 8, overflow: 'hidden', marginBottom: 8 }}>
            <View style={{ width: `${Math.min(Math.max(progress, 0), 100)}%`, height: '100%', backgroundColor: progress >= 100 ? '#10b981' : progressColor }} />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: '#6b7280' }}>{progress}%</Text>
            <View style={{ backgroundColor: statusBg, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, flexDirection: 'row', alignItems: 'center' }}>
              {statusLower === 'ongoing' ? (
                <Hourglass size={12} color={statusTextColor} style={{ marginRight: 6 }} />
              ) : statusLower === 'completed' ? (
                <Check size={12} color={statusTextColor} style={{ marginRight: 6 }} />
              ) : statusLower === 'pending' ? (
                <X size={12} color={statusTextColor} style={{ marginRight: 6 }} />
              ) : null}
              <Text style={{ fontSize: 12, color: statusTextColor, fontWeight: '600' }}>{project.status ?? 'Ongoing'}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
