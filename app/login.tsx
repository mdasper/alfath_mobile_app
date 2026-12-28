import {StyleSheet,Text,TextInput,View} from 'react-native';
import {router} from 'expo-router';
import {Btn,Header,Screen} from '@/src/ui';import {C} from '@/src/theme';
export default function Login(){return(<Screen><Header title="Welcome back" sub="Student login (preview)" back/><View style={s.form}><Text style={s.label}>Mobile number</Text><TextInput style={s.input} placeholder="Enter mobile number" keyboardType="phone-pad"/><Text style={s.label}>Password</Text><TextInput style={s.input} placeholder="Enter password" secureTextEntry/><Btn label="Log in" onPress={()=>router.replace('/(tabs)/home')}/><Text style={s.note}>Demo login — any details will open the preview.</Text></View></Screen>)}
const s=StyleSheet.create({form:{gap:12,marginTop:10},label:{fontWeight:'700',color:C.ink},input:{backgroundColor:C.white,borderWidth:1,borderColor:C.line,borderRadius:16,padding:16,fontSize:16},note:{color:C.muted,textAlign:'center'}});
