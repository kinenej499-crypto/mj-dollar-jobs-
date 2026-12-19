import React,{useState} from 'react';
import {View,Text,TextInput,FlatList,
TouchableOpacity,Linking,StyleSheet,
SafeAreaView} from 'react-native';
const A=["94523017","5645","4f90",
"9075","2f2487fd2e59"];
const R=A.join("-");
const U="https://refer.micro1.ai/"
+"referral/jobs?referralCode="+R;
const TM={E:'Easy',C:'Coding',N:'Engineering',
S:'Science',M:'Math',L:'Law',B:'Business',
D:'Education',G:'Design'};
const D=[
"Generalist AI Trainer*21-45*E*100*General knowledge",
"AI Trainer (Biology)*60-120*S*50*Biology, Life sciences",
"AI Trainer (Chemistry)*60-120*S*50*Chemistry, Lab science",
"AI Trainer (Physics)*60-120*S*50*Physics, Problem solving",
"AI Trainer (Mathematics)*60-120*M*100*Mathematics, Algebra",
"AI Trainer (Mathematics and Statistics)*60-120*M*100*Mathematics and statistics",
"AI Trainer (Computer Science)*60-120*C*100*Python, Algorithms",
"AI Trainer (Economics)*60-120*B*50*Economics, Finance",
"AI Trainer (Finance)*60-120*B*50*Finance, Accounting",
"AI Trainer (Law)*80-180*L*20*Law, Legal reasoning",
"AI Trainer (Medicine)*80-180*S*20*Medicine, Anatomy",
"AI Trainer (Psychology)*60-120*S*30*Psychology, Behavior",
"AI Trainer (History)*60-120*D*20*History, Research",
"AI Trainer (Philosophy)*60-120*D*20*Philosophy, Logic",
"Electronics, Embedded Systems and Robotics Specialist*50-123*N*5*Electronics, PCB design",
"Software Engineering Specialist*50-123*C*10*Software, Python, JavaScript",
"CAD/BIM and Mechanical Engineering Specialist*50-123*N*7*CAD, BIM, 3D modeling",
"Civil Engineering Specialist*50-123*N*5*Civil, Structural design",
"Electrical Engineering Specialist*50-123*N*5*Electrical, Circuits",
"Mechanical Engineering Specialist*50-123*N*8*Mechanical, Thermodynamics",
"Chemical Engineering Specialist*50-123*N*5*Chemical, Process design",
"Aerospace Engineering Specialist*50-123*N*3*Aerospace, Aerodynamics",
"Data Science Specialist*60-120*C*20*Python, Data analysis",
"Machine Learning Specialist*60-150*C*20*Machine learning, Python",
"Web Development Specialist*50-100*C*20*React, JavaScript, HTML",
"Mobile App Development Specialist*50-100*C*10*React Native, Flutter",
"UI/UX Design Specialist*50-100*G*10*Figma, UI design",
"Graphic Design Specialist*40-90*G*10*Photoshop, Illustrator",
"English and Literature Education Specialist*80-130*D*10*Literary analysis, Reading",
"Arts and Humanities Education Specialist*80-130*D*10*Arts and humanities",
"Math Education Specialist*80-130*D*10*Math teaching, Tutoring",
"Science Education Specialist*80-130*D*10*Science teaching",
"Language Education Specialist*80-130*D*10*Language teaching",
"Business Education Specialist*80-130*D*10*Business, Management",
"Accounting Specialist*50-100*B*10*Accounting, Excel",
"Marketing Specialist*50-100*B*10*Marketing, SEO",
"Sales Specialist*50-100*B*5*Sales, Negotiation",
"Human Resources Specialist*50-100*B*5*HR, Recruitment",
"Project Management Specialist*60-120*B*10*Project management",
"Legal Expert (Contract Law)*80-180*L*20*Contracts, Legal drafting",
"Legal Expert (Corporate Law)*80-180*L*20*Corporate law",
"Legal Expert (Intellectual Property)*80-180*L*20*IP, Patents, Trademarks",
"Legal Expert (Employment Law)*80-180*L*20*Employment law",
"Legal Expert (Tax Law)*80-180*L*20*Tax law",
"Legal Expert (Real Estate Law)*80-180*L*20*Real estate law",
"Legal Expert (Criminal Law)*80-180*L*20*Criminal law",
"Legal Expert (Family Law)*80-180*L*20*Family law",
"Legal Expert (Environmental Law)*80-180*L*10*Environmental law",
"Legal Expert (Securities Law)*80-180*L*20*Securities, Finance law",
"Legal Expert (Emerging Company and Venture Capital)*80-180*L*20*Startup formation, Venture capital",
"Medical Expert (General Medicine)*80-180*S*10*Medicine, Diagnosis",
"Medical Expert (Pediatrics)*80-180*S*5*Pediatrics",
"Medical Expert (Cardiology)*80-180*S*5*Cardiology",
"Medical Expert (Neurology)*80-180*S*5*Neurology",
"Medical Expert (Oncology)*80-180*S*5*Oncology",
"Medical Expert (Psychiatry)*80-180*S*5*Psychiatry",
"Nursing Specialist*60-120*S*10*Nursing, Patient care",
"Pharmacy Specialist*60-120*S*5*Pharmacy, Drugs",
"Dentistry Specialist*80-150*S*5*Dentistry",
"Physiotherapy Specialist*60-120*S*5*Physiotherapy",
"Nutrition Specialist*60-120*S*5*Nutrition, Diet",
"Biotechnology Specialist*60-120*S*10*Biotech, Lab work",
"Environmental Science Specialist*60-120*S*5*Environment, Sustainability",
"Agriculture Specialist*50-100*S*5*Agriculture, Farming",
"Geology Specialist*60-120*S*5*Geology, Earth science",
"Astronomy Specialist*60-120*S*3*Astronomy, Space",
"Statistics Specialist*60-120*M*20*Statistics, Probability",
"Algebra Specialist*60-120*M*20*Algebra, Equations",
"Calculus Specialist*60-120*M*20*Calculus",
"Geometry Specialist*60-120*M*10*Geometry",
"Data Analysis Specialist*60-120*M*20*Data, Excel, SQL",
"Financial Modeling Specialist*60-120*B*10*Financial modeling",
"Investment Specialist*60-120*B*10*Investing, Stocks",
"Banking Specialist*60-120*B*5*Banking, Finance",
"Insurance Specialist*60-120*B*5*Insurance",
"Real Estate Specialist*50-100*B*5*Real estate",
"E-commerce Specialist*50-100*B*10*E-commerce, Shopify",
"Social Media Specialist*40-90*B*10*Social media, Content",
"Content Writing Specialist*40-90*D*20*Writing, Editing",
"Copywriting Specialist*40-90*D*10*Copywriting",
"Translation Specialist*40-90*D*10*Translation, Languages",
"Journalism Specialist*50-100*D*5*Journalism, Writing",
"Public Relations Specialist*50-100*B*5*PR, Communications",
"Customer Support Specialist*30-60*B*20*Customer support",
"Virtual Assistant*25-50*B*20*Admin, Scheduling",
"Data Entry Specialist*25-50*E*20*Data entry, Typing",
"Transcription Specialist*30-60*E*10*Transcription, Listening",
"Audio Engineering Specialist*50-100*C*5*Audio, Sound design",
"Video Editing Specialist*40-90*G*10*Video editing, Premiere",
"Animation Specialist*50-100*G*5*Animation, 3D",
"Game Development Specialist*60-120*C*10*Unity, Game dev",
"Cybersecurity Specialist*60-150*C*10*Security, Networks",
"Cloud Computing Specialist*60-150*C*10*AWS, Cloud",
"DevOps Specialist*60-150*C*10*DevOps, Docker",
"Database Specialist*60-120*C*10*SQL, Databases",
"Blockchain Specialist*60-150*C*5*Blockchain, Crypto",
"AI Research Specialist*80-180*C*10*AI research",
"Robotics Specialist*60-150*N*5*Robotics",
"Automotive Engineering Specialist*50-123*N*5*Automotive",
"5-Axis and Mill-Turn CAM Expert (Autodesk Fusion)*60-120*N*1*Autodesk fusion, CAM programming",
"Media Programmer (Audio, Video, Graphics and 3D)*60-120*C*10*Audio, Video, Graphics",
"PhysioNet Competitor (Biomedical Signal Processing and ML)*60-120*S*50*Biotechnology, Biology, ML",
"Sensors, Electronics, and Communications Specialist*50-123*N*5*Sensors, Communications",
"Music Theory Specialist*50-100*D*5*Music theory",
"Sports Science Specialist*50-100*S*5*Sports science",
"Fashion Design Specialist*40-90*G*5*Fashion, Design",
"Interior Design Specialist*50-100*G*5*Interior design",
"Architecture Specialist*50-120*G*5*Architecture",
"Photography Specialist*40-90*G*5*Photography",
"Event Planning Specialist*40-90*B*5*Event planning",
"Travel Specialist*40-90*B*5*Travel, Tourism",
"Hospitality Specialist*40-90*B*5*Hospitality",
"Logistics Specialist*50-100*B*5*Logistics, Supply chain",
"Quality Assurance Specialist*50-100*C*10*QA, Testing",
"Technical Writing Specialist*50-100*D*10*Technical writing",
"Research Specialist*60-120*S*20*Research, Analysis"
];
const JOBS=D.map(function(x){
const p=x.split("*");
return {title:p[0],pay:"$"+p[1]+" / hr",
tag:TM[p[2]],openings:p[3]+" Openings",
skills:p[4],url:U};
});
const TAGS=['All','Easy','Coding','Engineering',
'Science','Math','Law','Business',
'Education','Design'];
export default function App(){
const [q,setQ]=useState('');
const [tag,setTag]=useState('All');
const [sv,setSv]=useState([]);
const F=JOBS.filter(function(j){
const l=q.toLowerCase();
const m=j.title.toLowerCase().includes(l)
|| j.skills.toLowerCase().includes(l);
const t=tag==='All'||j.tag===tag;
return m ? t : false;
});
return (
<SafeAreaView style={s.p}>
<TextInput style={s.se} placeholder="Search jobs, skills..."
value={q} onChangeText={setQ}/>
<View style={s.tr}>
<FlatList horizontal showsHorizontalScrollIndicator={false}
data={TAGS} keyExtractor={function(t){return t;}}
renderItem={function(o){
const on=o.item===tag;
return (<TouchableOpacity onPress={function(){setTag(o.item);}}
style={[s.t,on?s.to:null]}>
<Text style={on?s.ton:s.tn}>{o.item}</Text>
</TouchableOpacity>);
}}/>
</View>
<Text style={s.c}>All Jobs ({F.length}) - Saved ({sv.length})</Text>
<FlatList data={F} keyExtractor={function(j,i){return j.title+i;}}
renderItem={function(o){
const j=o.item; const on=sv.includes(j.title);
return (<View style={s.cd}>
<View style={s.r}><Text style={s.tp}>{j.tag}</Text>
<Text style={s.op}>{j.openings}</Text></View>
<Text style={s.ti}>{j.title}</Text>
<Text style={s.py}>{j.pay}</Text>
<Text style={s.sk}>{j.skills}</Text>
<View style={s.r}>
<TouchableOpacity style={s.ap} onPress={function(){Linking.openURL(j.url);}}>
<Text style={s.apt}>Apply Now</Text></TouchableOpacity>
<TouchableOpacity style={s.sv2} onPress={function(){
on ? setSv(sv.filter(function(x){return x!==j.title;}))
: setSv([...sv,j.title]);}}>
<Text style={s.svt}>{on?'Saved':'Save'}</Text>
</TouchableOpacity>
</View></View>);
}}/>
</SafeAreaView>);
}
const s=StyleSheet.create({
p:{flex:1,backgroundColor:'#F6F7FB'},
h:{backgroundColor:'#111827',padding:18},
l:{color:'#fff',fontSize:26,fontWeight:'800'},
a:{color:'#D1D5DB',marginTop:6,fontSize:14},
b:{color:'#A7F3D0',marginTop:4,fontSize:13},
se:{backgroundColor:'#fff',margin:14,padding:13,
borderRadius:12,fontSize:15},
tr:{paddingLeft:14,marginBottom:10},
t:{backgroundColor:'#fff',paddingHorizontal:14,
paddingVertical:8,borderRadius:20,marginRight:8},
to:{backgroundColor:'#111827'},
tn:{color:'#111827',fontWeight:'600'},
ton:{color:'#fff',fontWeight:'700'},
c:{paddingHorizontal:14,marginBottom:10,
fontWeight:'700',fontSize:15},
cd:{backgroundColor:'#fff',marginHorizontal:14,
marginBottom:12,padding:14,borderRadius:14},
r:{flexDirection:'row',justifyContent:'space-between',
alignItems:'center'},
tp:{backgroundColor:'#EEF2FF',color:'#4338CA',
paddingHorizontal:10,paddingVertical:5,
borderRadius:20,fontWeight:'700',fontSize:12},
op:{color:'#6B7280',fontSize:12},
ti:{fontSize:17,fontWeight:'700',marginTop:10,
lineHeight:22},
py:{color:'#059669',fontWeight:'800',
marginTop:6,fontSize:15},
sk:{color:'#6B7280',marginTop:5,fontSize:13},
ap:{backgroundColor:'#111827',paddingVertical:11,
paddingHorizontal:20,borderRadius:10,marginTop:12},
apt:{color:'#fff',fontWeight:'700'},
sv2:{borderWidth:1,borderColor:'#D1D5DB',
paddingVertical:10,paddingHorizontal:16,
borderRadius:10,marginTop:12},
svt:{fontWeight:'700'}
});