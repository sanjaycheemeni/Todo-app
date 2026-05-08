import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type Props = {
  title: string;
  description: string;
  status: boolean;
  onDone: () => void;
  onDelete: () => void;
};

export default function ItemCard({
  title,
  description,
  status,
  onDone,
  onDelete,
}: Props) {
  return (
    <View
      style={[
        styles.card,
        status && { borderLeftColor: '#29af00', borderLeftWidth: 4 },
      ]}
    >
      <View style={{ flex: 1 }}>
        <View style={styles.top}>
          {status && (
            <Ionicons name="checkmark-done-sharp" style={styles.completed} />
          )}
          <Text
            style={[
              styles.title,
              status && {
                textDecorationLine: 'line-through',
                color: '#d3d3d3',
              },
            ]}
          >
            {' '}
            {title}{' '}
          </Text>
          <View style={styles.icons}>
            {!status && (
              <TouchableOpacity style={styles.iconBtn} onPress={onDone}>
                <Ionicons name="checkmark-outline" style={styles.done} />
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.iconBtn} onPress={onDelete}>
              <Ionicons name="trash-outline" style={styles.delete} />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.desc}>{status ? 'Completed' : description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 0.5,
    borderColor: '#cecece',
    marginTop: 10,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    flex: 1,
  },
  icons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  done: {
    fontSize: 16,
    color: '#1D9E75',
    backgroundColor: '#E1F5EE',
    width: 32,
    height: 32,
    borderRadius: 8,
    textAlign: 'center',
    lineHeight: 32,
    overflow: 'hidden',
  },
  delete: {
    fontSize: 14,
    color: '#ef233c',
    backgroundColor: '#fff5f5',
    width: 32,
    height: 32,
    borderRadius: 8,
    textAlign: 'center',
    lineHeight: 32,
    overflow: 'hidden',
  },
  completed: {
    fontSize: 14,
    color: '#239e18',
    // backgroundColor: '#f5fff8',
    width: 32,
    height: 32,
    borderRadius: 8,
    textAlign: 'center',
    lineHeight: 32,
    overflow: 'hidden',
  },
  desc: {
    fontSize: 13,
    color: '#888',
    lineHeight: 20,
  },
  card_comp: {
    width: 100,
    transform: [{ rotate: '-90deg' }],
    color: 'red',
  },
});
