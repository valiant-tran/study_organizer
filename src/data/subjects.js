export const initialSubjects = [
 { id:'bio', name:'Biology', description:'Cell systems, genetics, and the living world.', sessions:[{topic:'Cellular respiration',date:'Today',minutes:55},{topic:'Cell membranes',date:'Nov 24',minutes:40},{topic:'DNA replication',date:'Nov 21',minutes:65}] },
 { id:'stats', name:'Statistics', description:'Probability, inference, and data analysis.', sessions:[{topic:'Confidence intervals',date:'Yesterday',minutes:45},{topic:'Sampling distributions',date:'Nov 25',minutes:50}] },
 { id:'history', name:'Modern history', description:'People and turning points that shaped the modern era.', sessions:[{topic:'The industrial revolution',date:'Nov 22',minutes:35}] }
]
export const totalMinutes = list => list.reduce((n,s)=>n+s.sessions.reduce((m,x)=>m+x.minutes,0),0)