import {StyleSheet,Text,View} from 'react-native';
import {router} from 'expo-router';
import {GraduationCap,Sparkles} from 'lucide-react-native';
import {Btn,Chip} from '@/src/ui';import {C} from '@/src/theme';
export default function Welcome(){return(<View style={s.page}><View style={s.logo}><GraduationCap size={52} color={C.gold}/></View><Chip label="AL-FATH ONLINE ACADEMY"/><Text style={s.title}>Learn one-to-one,{`\n`}from home.</Text><Text style={s.sub}>Personal online tuition for Classes 4–12. Live classes, homework, results and fees — all in one place.</Text><Btn label="Get Started" gold onPress={()=>router.push('/login')}/><Text style={s.note}>Preview with sample data</Text><Sparkles color={C.gold}/></View>)}
const s=StyleSheet.create({page:{flex:1,backgroundColor:C.deep,padding:26,paddingTop:90,gap:18},logo:{width:104,height:104,borderRadius:52,backgroundColor:C.white,alignItems:'center',justifyContent:'center'},title:{color:C.white,fontSize:40,lineHeight:46,fontWeight:'900'},sub:{color:'#d1fae5',fontSize:17,lineHeight:25},note:{color:'#a7f3d0',textAlign:'center'}});
