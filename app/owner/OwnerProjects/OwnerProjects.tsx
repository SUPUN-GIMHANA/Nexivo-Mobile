import * as React from 'react';
import { useState, useMemo } from 'react';
import { View, Text, ScrollView, Image, TextInput, TouchableOpacity } from 'react-native';
import { Bell, Search } from 'lucide-react-native';
import Profile from '../../../components/profile';
import BottomNavigationBar from '../OwnerNavigationBar/NavigationBar';
import ProjectCard from './ProjectCard';
import { useRouter } from 'expo-router';
import projectsData from './projects.json';

export default function OwnerProjects() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const tabs = ['All', 'Top Invest', 'Latest', 'Ongoing'];

  type Project = {
    id: number | string;
    title: string;
    image?: string;
    investors?: number;
    amount?: string; 
    amountValue?: number; 
    progress?: number;
    status?: string;
    createdAt?: string; 
  };

  // load projects from JSON 
  const projects: Project[] = (projectsData as unknown) as Project[];

  // compute filtered/sorted lists per tab
  const TOP_INVEST_AMOUNT_THRESHOLD = 10000000; // LKR 10,000,000

  const filteredProjects = useMemo(() => {
    let list: Project[] = projects;

    if (activeTab === 'Top Invest') {
      list = projects
        .filter((p) => (p.amountValue ?? 0) >= TOP_INVEST_AMOUNT_THRESHOLD)
        .sort((a, b) => (b.amountValue ?? 0) - (a.amountValue ?? 0));
    } else if (activeTab === 'Latest') {
      list = [...projects].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    } else if (activeTab === 'Ongoing') {
      list = projects.filter((p) => (p.status ?? '').toLowerCase() === 'ongoing');
    }

    // apply search filter (case-insensitive) across title, category, location
    const q = searchQuery.trim().toLowerCase();
    if (q.length > 0) {
      list = list.filter((p) => {
        const inTitle = (p.title ?? '').toString().toLowerCase().includes(q);
        const inCategory = (p as any).category ? ((p as any).category as string).toLowerCase().includes(q) : false;
        const inLocation = (p as any).location ? ((p as any).location as string).toLowerCase().includes(q) : false;
        return inTitle || inCategory || inLocation;
      });
    }

    return list;
  }, [activeTab, searchQuery]);

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12, backgroundColor: 'white' }}>
        <View style={{ marginBottom: 14 }}>
          <Profile onBellPress={() => {}} />
        </View>

        {/* Search */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 3, paddingVertical: 10, backgroundColor: '#f3f4f6', borderRadius: 28, marginRight: 10 }}>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              style={{ flex: 1, paddingHorizontal: 14, fontSize: 15 }}
            />
            <Search size={18} color="#6b7280" style={{ marginRight: 12 }} />
          </View>
          <TouchableOpacity onPress={() => setActiveTab('All')} style={{ flex: 1, backgroundColor: '#1e3a8a', paddingVertical: 10, borderRadius: 999, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '600', fontSize: 15 }}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sub navigation tabs */}
      <View style={{ backgroundColor: 'white', paddingVertical: 12, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: '#eef2ff' }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={{ marginRight: 12 }}>
                <View style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: isActive ? '#1e3a8a' : 'white', borderWidth: isActive ? 0 : 1, borderColor: '#e6edf7' }}>
                  <Text style={{ color: isActive ? 'white' : '#374151', fontWeight: isActive ? '700' : '600' }}>{tab}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Projects list */}
  <ScrollView style={{ paddingHorizontal: 24, paddingTop: 16 }}>
        {filteredProjects.length === 0 ? (
          <View style={{ paddingVertical: 60, alignItems: 'center' }}>
            <Text style={{ color: '#6b7280' }}>No projects found for "{activeTab}"</Text>
          </View>
        ) : (
          filteredProjects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p as any}
              onPress={() => (router as any).push(`/owner/OwnerProjects/${p.id}`)}
            />
          ))
        )}

        <View style={{ height: 28 }} />
      </ScrollView>

      {/* Bottom navigation */}
      <BottomNavigationBar activeTab="projects" setActiveTab={() => {}} />
    </View>
  );
}
