export interface ApiResponse<T> {
  status: number;
  data: T;
}

export interface AgentRole {
  uuid: string;
  displayName: string;
  description: string;
  displayIcon: string;
}

export interface AgentAbility {
  slot: string;
  displayName: string;
  description: string;
  displayIcon: string;
}

export interface Agent {
  uuid: string;
  displayName: string;
  description: string;
  developerName: string;
  displayIcon: string;
  displayIconSmall: string;
  bustPortrait?: string | null;
  fullPortrait?: string | null;
  killfeedPortrait?: string;
  background?: string | null;
  backgroundGradientColors?: string[];
  role?: AgentRole | null;
  abilities: AgentAbility[];
  isPlayableCharacter: boolean;
}

export interface MapCallout {
  regionName: string;
  superRegionName?: string | null;
  location: { x: number; y: number };
}

export interface ValorantMap {
  uuid: string;
  displayName: string;
  narrativeDescription?: string | null;
  tacticalDescription?: string | null;
  coordinates?: string | null;
  displayIcon?: string | null;
  listViewIcon?: string | null;
  splash?: string | null;
  mapUrl?: string;
  xMultiplier?: number;
  yMultiplier?: number;
  xScalarToAdd?: number;
  yScalarToAdd?: number;
  callouts?: MapCallout[];
}

export interface WeaponChroma { uuid: string; displayName: string; displayIcon?: string | null; fullRender?: string | null; swatch?: string | null; streamedVideo?: string | null }
export interface WeaponSkinLevel { uuid: string; displayName?: string | null; displayIcon?: string | null; streamedVideo?: string | null }
export interface WeaponSkin { uuid: string; displayName: string; displayIcon?: string | null; chromas: WeaponChroma[]; levels: WeaponSkinLevel[] }
export interface DamageRange { rangeStartMeters: number; rangeEndMeters: number; headDamage: number; bodyDamage: number; legDamage: number }
export interface Weapon {
  uuid: string;
  displayName: string;
  category: string;
  displayIcon: string;
  weaponStats?: { fireRate: number; magazineSize: number; equipTimeSeconds: number; reloadTimeSeconds: number; damageRanges: DamageRange[] } | null;
  shopData?: { cost: number; categoryText: string } | null;
  skins: WeaponSkin[];
}
