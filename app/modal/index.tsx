import ThemedButton from '@/presentation/shared/ThemedButton';
import ThemedView from '@/presentation/shared/ThemedView';
import { Link, router } from 'expo-router';
import { Text } from 'react-native';

const ModalScreen = () => {
  return (
    <ThemedView>
      <Link asChild href={'/modal/modal-window'}>
        <Text className=' text-light-text dark:text-dark-text my-2 text-xl'>
          abrir modal
        </Text>
      </Link>
      <ThemedButton
        className=' mx-5'
        onPress={() => router.push('/modal/modal-window')}
      >abrir modal</ThemedButton>
    </ThemedView>
  );
};
export default ModalScreen;
