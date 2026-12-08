// General agent suggestions per map (map archetype + commonly recommended picks).
// Not tied to a specific patch: agent meta shifts often, so these are starting points for beginners.
export interface MapAgentTip { th: string; en: string; agents: string[] }

export const mapAgentTips: Record<string, MapAgentTip> = {
  ascent: { agents: ['Omen', 'Sova', 'KAY/O', 'Killjoy', 'Jett'], th: 'แมพเปิดกลางที่ควบคุม Mid สำคัญมาก เหมาะกับสโมคและข้อมูลจากอินิเชียเตอร์', en: 'Open mid map where mid control matters. Smokes and recon info shine.' },
  bind: { agents: ['Brimstone', 'Viper', 'Raze', 'Skye', 'Cypher'], th: 'ไม่มี Mid มีเทเลพอร์ต แมพแคบ เหมาะกับสกิลเคลียร์พื้นที่และกั้นด้วยควัน', en: 'No mid and two teleporters. Tight lanes reward area clearing and walls.' },
  haven: { agents: ['Omen', 'Sova', 'Fade', 'Killjoy', 'Jett'], th: 'มี 3 ไซต์ ต้องมีข้อมูลและควันพร้อมหมุนทีมเร็ว', en: 'Three sites: info, smokes, and fast rotations are key.' },
  split: { agents: ['Raze', 'Omen', 'Sage', 'Breach', 'Cypher'], th: 'แมพแคบ มีเชือกและความสูง สกิลระเบิดและสโมคใช้ได้ดี', en: 'Tight map with ropes and verticality. Explosives and smokes work well.' },
  icebox: { agents: ['Viper', 'Sova', 'Jett', 'Sage', 'Killjoy'], th: 'แมพแนวตั้ง ลูกดอกของ Sova และกำแพงของ Viper ช่วยได้มาก', en: 'Very vertical. Sova darts and Viper walls are strong.' },
  breeze: { agents: ['Viper', 'Sova', 'Jett', 'Chamber', 'Cypher'], th: 'แมพโล่งกว้าง ระยะไกล เหมาะกับสไนเปอร์และสกิลกั้นพื้นที่ใหญ่', en: 'Wide and open with long sightlines. Snipers and large-area utility.' },
  fracture: { agents: ['Breach', 'Brimstone', 'Neon', 'Fade', 'Killjoy'], th: 'แมพแบบสองฝั่งสปอว์น เหมาะกับการบุกหลายทางและสกิลที่ล็อกพื้นที่', en: 'Attackers can split from both sides. Strong entry and area-lock utility.' },
  pearl: { agents: ['Astra', 'Harbor', 'Fade', 'Killjoy', 'Jett'], th: 'ไม่มีกลไกพิเศษ เน้นการควบคุม Mid และข้อมูลจากสกิลแมป', en: 'No gimmicks. Mid control and information utility decide rounds.' },
  lotus: { agents: ['Omen', 'Astra', 'Fade', 'Gekko', 'Killjoy'], th: 'มี 3 ไซต์ พร้อมประตูหมุนและประตูพัง ต้องการข้อมูลและการหมุนทีมที่ดี', en: 'Three sites with rotating and breakable doors. Info and smart rotations.' },
  sunset: { agents: ['Omen', 'Clove', 'Fade', 'Cypher', 'Neon'], th: 'แมพที่ Mid มีบทบาทมาก สโมคและการรุกเร็วทำงานได้ดี', en: 'Mid is important. Smokes and fast executes work well.' },
  abyss: { agents: ['Omen', 'Sova', 'Cypher', 'Jett', 'Chamber'], th: 'ขอบแมพเป็นเหวตกได้ ระวังตำแหน่ง เหมาะกับสกิลข้อมูลและสกิลควบคุมพื้นที่', en: 'Edges drop into the void. Info and area-control utility help a lot.' },
};
