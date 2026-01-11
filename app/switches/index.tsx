import ThemdSwitch from '@/presentation/shared/ThemdSwitch';
import { ThemedCard } from '@/presentation/shared/ThemedCard';
import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';
import { Switch } from 'react-native';

type States = {
  isActive:boolean,
  isHungry:boolean,
  isHappy:boolean
}

const Switches = () => {



  const [state,setState] = useState<States>({
    isActive:true,
    isHungry:false,
    isHappy:true
  })


  return (
    <ThemedView margin className=" mt-2">
      <ThemedCard>
        <ThemdSwitch 
          text='Activo'
          value={state.isActive}
          onValueChange={(value) => setState({...state,isActive:value})}
          className=' mb-2'
        />
        <ThemdSwitch 
          text='Hambriento'
          value={state.isHungry}
          onValueChange={(value) => setState({...state,isHungry:value})}
          className=' mb-2'
        />
        <ThemdSwitch 
          text='Feliz'
          value={state.isHappy}
          onValueChange={(value) => setState({...state,isHappy:value})}
          className=' mb-2'
        />
      </ThemedCard>
      
    </ThemedView>
  );
};
export default Switches;
