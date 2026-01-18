import ThemedButton from '@/presentation/shared/ThemedButton';
import ThemedView from '@/presentation/shared/ThemedView';
import { Alert } from 'react-native';

const AlertsScreen = () => {

  const createTwoButtonAlert = () => {
    Alert.alert('titlo de Alerta II','Mensaje de alerta II',[
      {
        text:'Cancelar',
        onPress:() => console.log('cancelar pressed II'),
        style:'cancel',
      },{
        text:'ok',
        onPress:() => console.log('ok pressed II')
      }
    ])
  }

  const createThreeButtonAlert = () => {
    Alert.alert('titulo de alerta III','Mensaje de alerta III',[
      {
        text:'Preguntame despues',
        onPress:() => console.log('askme later pressed')
      },
      {
        text:'Cancelar',
        onPress:() => console.log('cancel III pressed'),
        style:'cancel'
      },
      {text:'Ok',
        onPress:() => console.log('ok press III')
      }
    ])
  }

  return (
    <ThemedView margin>
      <ThemedButton
        onPress={createTwoButtonAlert}
        className=' my-5'
      >alert II</ThemedButton>
      <ThemedButton
        onPress={createThreeButtonAlert}
      >alert III</ThemedButton>
    </ThemedView>
  );
};
export default AlertsScreen;
