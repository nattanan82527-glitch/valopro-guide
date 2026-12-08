import type { Agent } from '../types/valorant';

const HTML_ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

/** แปลงข้อความจาก API ให้เป็นข้อความธรรมดา อ่านง่าย และไม่แสดงแท็ก HTML */
export function humanizeAbilityDescription(raw: string | null | undefined, language: 'th' | 'en' = 'th'): string {
  if (!raw) return language === 'th' ? 'ยังไม่มีคำอธิบายสกิลจากแหล่งข้อมูล' : 'No ability description is available.';

  let text = raw
    .replace(/<br\s*\/?\s*>/gi, '\n')
    .replace(/<\/?(?:p|div|li|ul|ol|strong|em|span|b|i)[^>]*>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&amp;|&lt;|&gt;|&quot;|&#39;/g, (entity) => HTML_ENTITIES[entity] ?? ' ')
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // API บางรายการใช้คำสั่งภาษาอังกฤษแบบตัวพิมพ์ใหญ่ จึงแปลงเฉพาะคำที่เป็นคำสั่งทั่วไป
  const replacements: Array<[RegExp, string]> = language === 'th' ? [
    [/\bEQUIP\b/gi, 'เตรียมสกิล'],
    [/\bACTIVATE\b/gi, 'กดใช้'],
    [/\bALT FIRE\b/gi, 'กดคลิกขวาเพื่อ'],
    [/\bFIRE\b/gi, 'กดปล่อย'],
    [/\bRE-USE\b/gi, 'กดใช้อีกครั้งเพื่อ'],
    [/\bREUSE\b/gi, 'กดใช้อีกครั้งเพื่อ'],
    [/\bHOLD\b/gi, 'กดค้างเพื่อ'],
    [/\bTOGGLE\b/gi, 'กดสลับเพื่อ'],
    [/\bPRESS\b/gi, 'กด'],
    [/\bRELOAD\b/gi, 'เติมกระสุน'],
  ] : [
    [/\bEQUIP\b/gi, 'Equip'],
    [/\bACTIVATE\b/gi, 'Activate'],
    [/\bALT FIRE\b/gi, 'Right-click to'],
    [/\bRE-USE\b/gi, 'Use again to'],
    [/\bREUSE\b/gi, 'Use again to'],
    [/\bHOLD\b/gi, 'Hold to'],
    [/\bTOGGLE\b/gi, 'Toggle to'],
    [/\bPRESS\b/gi, 'Press'],
    [/\bRELOAD\b/gi, 'Reload'],
  ];
  for (const [pattern, replacement] of replacements) text = text.replace(pattern, replacement);

  return text
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([.!?])(?=[^\s])/g, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function abilityKey(slot: string): string {
  const keys: Record<string, string> = {
    Ability1: 'Q',
    Ability2: 'E',
    Grenade: 'C',
    Ultimate: 'X',
  };
  return keys[slot] ?? slot;
}

export function getRoleDescription(role: string | undefined, language: 'th' | 'en' = 'th'): string {
  const descriptions: Record<string, { th: string; en: string }> = {
    Duelist: { th: 'ตัวเปิดไฟต์ เน้นเข้าปะทะ สร้างพื้นที่ และหาจังหวะเก็บคิลให้ทีม', en: 'Entry fraggers who create space, take fights, and look for openings for the team.' },
    Initiator: { th: 'ตัวช่วยเปิดข้อมูลและเปิดทาง ใช้สกิลเช็กมุมหรือทำให้ศัตรูเสียจังหวะ', en: 'Gather information and help the team enter by scouting angles or disrupting defenders.' },
    Controller: { th: 'ตัวคุมพื้นที่ ใช้ควันหรือกำแพงปิดมุมยิงเพื่อให้ทีมเข้าหรือยึดพื้นที่ได้ง่ายขึ้น', en: 'Control sightlines with smokes and barriers so the team can take or hold space.' },
    Sentinel: { th: 'ตัวตั้งรับและคุมพื้นที่ด้านหลัง วางอุปกรณ์เฝ้าระวังหรือชะลอศัตรู', en: 'Anchor sites and watch the flank with utility that detects or slows opponents.' },
  };
  const item = descriptions[role ?? ''];
  return item ? item[language] : language === 'th' ? 'เลือกตำแหน่งและรูปแบบการเล่นให้เหมาะกับแผนของทีม' : 'Choose a role and playstyle that fits your team strategy.';
}

export function getAgentRole(agent: Agent, language: 'th' | 'en' = 'th'): string {
  return agent.role?.displayName ?? (language === 'th' ? 'ไม่ระบุตำแหน่ง' : 'Unassigned');
}
