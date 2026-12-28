import {StyleSheet,Text} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {Bar,Btn,Card,Header,Screen} from '@/src/ui';import {courses} from '@/src/data';import {C} from '@/src/theme';
export default function CourseDetail(){const{id}=useLocalSearchParams();const c=courses.find(x=>x.id===id)??courses[0];return(<Screen><Header title={c.subject} sub={`${c.teacher} · ${c.lessons}`} back/><Card><Text style={s.h}>Course progress</Text><Bar value={c.progress} color={c.color}/><Text style={s.sub}>{c.progress}% completed · Next class {c.next}</Text></Card>{['Chapter notes','Practice worksheet','Recorded class','Doubt session'].map(x=>(<Card key={x}><Text style={s.item}>{x}</Text><Text style={s.sub}>Tap in the full app to open.</Text></Card>))}<Btn label="Join Next Class"/></Screen>)}
const s=StyleSheet.create({h:{fontSize:19,fontWeight:'900',color:C.ink,marginBottom:12},item:{fontWeight:'800',color:C.ink},sub:{color:C.muted,marginTop:8}});
