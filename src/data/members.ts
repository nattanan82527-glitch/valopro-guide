export interface Member {
  name: string;
  nickname: string;
  studentId: string;
  /** Responsibility in this project (shown on the About page). */
  role: string;
  /** Photo path under /public, e.g. "/members/member1.jpg". Leave empty to show initials. */
  photo: string;
}

// TODO: fill in every member before submitting. Put photos in public/members/ and set `photo`.
export const members: Member[] = [
  { name: 'นายณัฏฐ์ธนัน วิเชียรกันทา', nickname: '', studentId: '1680701016', role: '', photo: '/members/member1.jpg' },
  { name: '', nickname: '', studentId: '', role: '', photo: '/members/member2.jpg' },
  { name: '', nickname: '', studentId: '', role: '', photo: '/members/member3.jpg' },
];
