import { Feather } from '@expo/vector-icons';

export const icon = {
    Profile: (props: any) => <Feather name='user' size={24} {...props}/>,
    Map: (props: any) => <Feather name='map-pin' size={24} {...props}/>,
    MyDevices: (props: any) => <Feather name='radio' size={24} {...props}/>,
};