import { View, StyleSheet } from 'react-native';
import React from 'react';
import SearchBar from '@/components/SearchBar';
import FilterChips from '@/components/FilterChips';
import Nav from '@/components/Nav';
import Library from '@/components/Library';
import EpisodeCategoryCard from '@/components/EpisodeCategoryCard';

const Hello = () => {
  return (
    <View style={styles.main}>
      <View testID="navbarv">
        <Nav />
      </View>

      <View testID="textDiv">
        <Library />
      </View>

      <View testID="searchbarv" style={styles.searchbarv}>
        <SearchBar />
      </View>

      <View testID="filterChips" style={styles.filterChips}>
        <FilterChips />
      </View>

      <View testID="episodeCategory" style={styles.episodeCategory}>
        <EpisodeCategoryCard
          title="Body Systems"
          episodes={12}
          updated="2 june"
          items={['Respiratory System', 'Circulatory System', 'Nervous System','+10']}
          icon="Body Systems"
        />
        <EpisodeCategoryCard
          title="Medical Conditions"
          episodes={27}
          updated="1june"
          items={['Respiratory System', 'Circulatory System', 'Nervous System','+10']}
          icon="Body Systems"
        />
        <EpisodeCategoryCard
          title="Diagonotics"
          episodes={12}
          updated="29 May"
          items={['Respiratory System', 'Circulatory System', 'Nervous System','+10' ]}
          icon="Body Systems"
        />
      </View>
      
    </View>
  );
};

export default Hello;

const styles = StyleSheet.create({
  main: {
    backgroundColor: '#d1f2fdff',
    paddingHorizontal: 16,
    paddingTop: 24,
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10363d',
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#ffffff66',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  textDiv: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#ffffffaa',
    borderRadius: 8,
  },
  searchbarv: {
    marginTop: 3,
    paddingHorizontal: 4,
  },
  filterChips: {
    marginTop: 8,
    paddingHorizontal: 4,
  },
  episodeCategory: {
    marginTop: 12,
    paddingHorizontal: 4,
  },
});
