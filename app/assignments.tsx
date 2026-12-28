import {StyleSheet,Text} from 'react-native';
import {CheckCircle2,Clock3} from 'lucide-react-native';
import {Card,Header,Screen} from '@/src/ui';import {assignments} from '@/src/data';import {C} from '@/src/theme';
export default function Assignments(){return(<Screen><Header title="Assignments" sub="Homework and worksheets" back/>{assignments.map(([title,subj,due,done])=>(<Card key={String(title)}>{done?<CheckCircle2 color={C.emerald}/>:<Clock3 color={C.gold}/>}<Text style={s.h}>{title}</Text><Text style={s.sub}>{subj} · {due}</Text></Card>))}</Screen>)}
const s=StyleSheet.create({h:{fontWeight:'900',color:C.ink,fontSize:17,marginTop:10},sub:{color:C.muted,marginTop:4}});
