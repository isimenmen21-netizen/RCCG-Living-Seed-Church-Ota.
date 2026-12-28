export type PastorateMember = {
  /** Unique, URL-friendly identifier, e.g. "pastor-john-doe". */
  id: string;
  name: string;
  position: string;
  photo: string;
  photoAlt: string;
  /** Optional short biography. When present, a "Read profile" button appears. */
  bio?: string;
  isPlaceholder?: boolean;
};

/**
 * Official pastorate profiles.
 *
 * Add confirmed profiles here using this shape:
 *
 * {
 *   id: "pastor-full-name",
 *   name: "Pastor Full Name",
 *   position: "Official position or title",
 *   photo: "/images/pastorate/pastor-full-name.jpg",
 *   photoAlt: "Portrait of Pastor Full Name",
 *   bio: "Short official biography, if supplied.",
 * }
 *
 * Do not add names, titles or biographies until they are confirmed by the church.
 * While this list is empty, the website shows clearly marked placeholders.
 */
export const pastorateMembers: PastorateMember[] = [];

/** Neutral placeholders shown only while `pastorateMembers` is empty. */
export const pastoratePlaceholders: PastorateMember[] = [
  {
    id: "placeholder-1",
    name: "Name to be supplied",
    position: "Position to be supplied",
    photo: "/images/pastorate/pastorate-placeholder-1.svg",
    photoAlt: "Neutral portrait placeholder for a pastorate member",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    name: "Name to be supplied",
    position: "Position to be supplied",
    photo: "/images/pastorate/pastorate-placeholder-2.svg",
    photoAlt: "Neutral portrait placeholder for a pastorate member",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    name: "Name to be supplied",
    position: "Position to be supplied",
    photo: "/images/pastorate/pastorate-placeholder-3.svg",
    photoAlt: "Neutral portrait placeholder for a pastorate member",
    isPlaceholder: true,
  },
  {
    id: "placeholder-4",
    name: "Name to be supplied",
    position: "Position to be supplied",
    photo: "/images/pastorate/pastorate-placeholder-4.svg",
    photoAlt: "Neutral portrait placeholder for a pastorate member",
    isPlaceholder: true,
  },
];

export function getPastorateDisplayList(): PastorateMember[] {
  return pastorateMembers.length > 0 ? pastorateMembers : pastoratePlaceholders;
}

export function getPastoratePreviewList(limit = 4): PastorateMember[] {
  return getPastorateDisplayList().slice(0, limit);
}
