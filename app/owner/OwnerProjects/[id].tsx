import * as React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { User, Hourglass, Check, X } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import projectsData from './projects.json';
import BottomNavigationBar from '../OwnerNavigationBar/NavigationBar';

export default function ProjectDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = params.id as string | undefined;

  const project: any = (projectsData as any).find((p: any) => String(p.id) === String(id));

  if (!project) {
    return (
      <View style={{ flex: 1, backgroundColor: '#f9fafb', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#6b7280' }}>Project not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 12 }}>
          <Text style={{ color: '#1e3a8a' }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#eef2ff' }}>
        <TouchableOpacity onPress={() => router.back()} style={{ paddingVertical: 6 }}>
          <Text style={{ color: '#1e3a8a', fontWeight: '600' }}>← Back</Text>
        </TouchableOpacity>
      </View>

  <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 36 }}>
        {/* Hero image */}
        {project.image ? (
          <Image source={{ uri: project.image }} style={{ width: '100%', height: 220, borderRadius: 12 }} resizeMode="cover" />
        ) : (
          <View style={{ width: '100%', height: 220, backgroundColor: '#e5e7eb', borderRadius: 12 }} />
        )}

        {/* Summary card */}
        <View style={{ marginTop: 14, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 6 }}>{project.title}</Text>

          <Text style={{ color: '#6b7280', fontSize: 12, marginBottom: 8 }}>{project.createdAt ?? ''}</Text>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <User size={14} color="#f59e0b" style={{ marginRight: 8 }} />
              <View>
                <Text style={{ fontSize: 13, color: '#6b7280' }}>Invested :</Text>
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{project.amount ?? 'LKR 0'}</Text>
              </View>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 12, color: '#6b7280' }}>ROI</Text>
              <Text style={{ fontWeight: '700', color: '#111827' }}>{project.roi ?? project.expectedROI ?? project.investorInsights?.expectedROI ?? project.roi ?? '—'}</Text>
            </View>
          </View>

          {/* Progress bar */}
          <View style={{ height: 10, backgroundColor: '#f3f4f6', borderRadius: 8, overflow: 'hidden', marginBottom: 10 }}>
            {(() => {
              const s = (project.status ?? '').toString().toLowerCase();
              const progressColor = s === 'completed' ? '#10b981' : s === 'pending' ? '#ef4444' : '#f59e0b';
              return (
                <View style={{ width: `${Math.min(Math.max(project.progress ?? 0, 0), 100)}%`, height: '100%', backgroundColor: project.progress >= 100 ? '#10b981' : progressColor }} />
              );
            })()}
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: '#6b7280' }}>{project.progress ?? 0}%</Text>
            {(() => {
              const s = (project.status ?? '').toString().toLowerCase();
              const bg = s === 'ongoing' ? '#ffedd5' : s === 'pending' ? '#fee2e2' : s === 'completed' ? '#ecfdf5' : '#dbeafe';
              const color = s === 'ongoing' ? '#c2410c' : s === 'pending' ? '#dc2626' : s === 'completed' ? '#10b981' : '#1e3a8a';
              return (
                <View style={{ backgroundColor: bg, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, flexDirection: 'row', alignItems: 'center' }}>
                  {s === 'ongoing' ? (
                    <Hourglass size={12} color={color} style={{ marginRight: 6 }} />
                  ) : s === 'completed' ? (
                    <Check size={12} color={color} style={{ marginRight: 6 }} />
                  ) : s === 'pending' ? (
                    <X size={12} color={color} style={{ marginRight: 6 }} />
                  ) : null}
                  <Text style={{ color, fontWeight: '600' }}>{project.status ?? ''}</Text>
                </View>
              );
            })()}
          </View>
        </View>

        {/* Overview */}
        {project.overview ? (
          <View style={{ marginTop: 12, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Overview</Text>
            <Text style={{ color: '#374151', lineHeight: 20 }}>{project.overview}</Text>
          </View>
        ) : null}

        {/* Project Progress */}
        {Array.isArray(project.projectProgress) && project.projectProgress.length > 0 ? (
          <View style={{ marginTop: 12, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Project Progress</Text>
            {project.projectProgress.map((line: string, idx: number) => (
              <Text key={idx} style={{ color: '#374151', marginBottom: 6 }}>• {line}</Text>
            ))}
          </View>
        ) : null}

        {/* Investment Summary */}
        {Array.isArray(project.investmentSummary) && project.investmentSummary.length > 0 ? (
          <View style={{ marginTop: 12, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Investment Summary</Text>
            {project.investmentSummary.map((item: string, idx: number) => (
              <Text key={idx} style={{ color: '#374151', marginBottom: 6 }}>• {item}</Text>
            ))}
          </View>
        ) : null}

        {/* Investor Insights */}
        {project.investorInsights ? (
          <View style={{ marginTop: 12, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Investor Insights</Text>
            <Text style={{ color: '#374151', marginBottom: 6 }}>Total Investors: {project.investorInsights.totalInvestors ?? project.investors ?? '—'}</Text>
            <Text style={{ color: '#374151', marginBottom: 6 }}>Average Investment: {project.investorInsights.averageInvestment ?? '—'}</Text>
            <Text style={{ color: '#374151', marginBottom: 6 }}>Highest Investment: {project.investorInsights.highestInvestment ?? '—'}</Text>
            <Text style={{ color: '#374151', marginBottom: 6 }}>Expected ROI: {project.investorInsights.expectedROI ?? project.roi ?? '—'}</Text>
          </View>
        ) : null}

        {/* Documents */}
        {Array.isArray(project.documentsAvailable) && project.documentsAvailable.length > 0 ? (
          <View style={{ marginTop: 12, backgroundColor: 'white', padding: 14, borderRadius: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Documents Available</Text>
            {project.documentsAvailable.map((doc: any, idx: number) => (
              <TouchableOpacity
                key={idx}
                onPress={() => doc.url ? Linking.openURL(doc.url) : null}
                style={{ marginBottom: 8 }}
              >
                <Text style={{ color: doc.url ? '#1e3a8a' : '#6b7280', textDecorationLine: doc.url ? 'underline' : 'none' }}>{doc.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        {/* Footer meta */}
        <View style={{ marginTop: 12, marginBottom: 36 }}>
          <Text style={{ color: '#6b7280' }}>Risk Level: <Text style={{ color: '#111827', fontWeight: '700' }}>{project.riskLevel ?? '—'}</Text></Text>
          <Text style={{ color: '#6b7280', marginTop: 6 }}>Category: <Text style={{ color: '#111827', fontWeight: '700' }}>{project.category ?? '—'}</Text></Text>
          <Text style={{ color: '#6b7280', marginTop: 6 }}>Location: <Text style={{ color: '#111827', fontWeight: '700' }}>{project.location ?? '—'}</Text></Text>
        </View>
      </ScrollView>

      <BottomNavigationBar activeTab="projects" setActiveTab={() => {}} />
    </View>
  );
}
