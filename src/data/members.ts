import { member1Photo, member2Photo, member3Photo } from './memberPhotos';

export interface Member {
  name: string;
  nickname: string;
  studentId: string;
  /** Responsibility in this project (shown on the About page). */
  role: string;
  /** Image URL or base64 data URI. Leave empty to show initials. */
  photo: string;
}

// TODO: fill in name, nickname, student ID and role for every member before submitting.
// Photos are embedded as base64 in memberPhotos.ts.
export const members: Member[] = [
  { name: 'นายณัฏฐ์ธนัน วิเชียรกันทา', nickname: '', studentId: '1680701016', role: '', photo: member1Photo },
  { name: '', nickname: '', studentId: '', role: '', photo: member2Photo },
  { name: '', nickname: '', studentId: '', role: '', photo: member3Photo },
];
