import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, Dimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getMovieDetails, getImageUrl, Movie } from '../../services/tmdb';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function MovieDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  const loadMovieDetails = async () => {
    setLoading(true);
    const data = await getMovieDetails(Number(id));
    setMovie(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#666" />
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {movie.backdrop_path ? (
        <Image
          source={{ uri: getImageUrl(movie.backdrop_path, 'w780') }}
          style={styles.backdrop}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.backdrop, styles.noBackdrop]}>
          <Ionicons name="film-outline" size={60} color="#666" />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.posterContainer}>
          {movie.poster_path ? (
            <Image
              source={{ uri: getImageUrl(movie.poster_path, 'w342') }}
              style={styles.poster}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.poster, styles.noPoster]}>
              <Ionicons name="film-outline" size={40} color="#666" />
            </View>
          )}
        </View>

        <Text style={styles.title}>{movie.title}</Text>

        <View style={styles.metaContainer}>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={20} color="#ffd700" />
            <Text style={styles.rating}>{movie.vote_average.toFixed(1)}</Text>
          </View>
          {movie.release_date && (
            <Text style={styles.releaseDate}>
              {new Date(movie.release_date).getFullYear()}
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>
            {movie.overview || 'No overview available.'}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
  },
  backdrop: {
    width: width,
    height: width * 0.6,
    backgroundColor: '#1a1a1a',
  },
  noBackdrop: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  posterContainer: {
    alignItems: 'center',
    marginTop: -60,
    marginBottom: 16,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    borderWidth: 3,
    borderColor: '#000',
  },
  noPoster: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rating: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  releaseDate: {
    fontSize: 16,
    color: '#999',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  overview: {
    fontSize: 15,
    color: '#ccc',
    lineHeight: 22,
  },
});
