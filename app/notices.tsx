import {StyleSheet,Text} from 'react-native';
import {Bell} from 'lucide-react-native';
import {Card,Header,Screen} from '@/src/ui';import {notices} from '@/src/data';import {C} from '@/src/theme';
export default function Notices(){return(<Screen><Header title="Notices" sub="Updates from Alfath" back/>{notices.map(([t,b])=>(<Card key={t}><Bell color={C.gold}/><Text style={s.h}>{t}</Text><Text style={s.sub}>{b}</Text></Card>))}</Screen>)}
const s=StyleSheet.create({h:{fontWeight:'900',color:C.ink,fontSize:17,marginTop:10},sub:{color:C.muted,marginTop:5,lineHeight:21}});
