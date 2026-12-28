/**
 * Official RCCG vision and mission statements, plus the church's values.
 * Vision and mission text is reproduced as supplied and should not be edited
 * without confirmation from church leadership.
 */

export const visionStatements: string[] = [
  "To make heaven.",
  "To take as many people with us.",
  "To have a member of RCCG in every family of all nations.",
];

export const missionStatements: string[] = [
  "To accomplish the vision of making heaven, holiness will be our lifestyle.",
  "To accomplish the vision of taking as many people with us and having a member of RCCG in every family of all nations, we will plant churches within five minutes walking distance in developing countries and five minutes driving distance in developed countries.",
  "We will pursue these objectives until every nation in the world is reached for the Lord Jesus Christ.",
];

export type ValueIconName =
  | "faith"
  | "love"
  | "holiness"
  | "service"
  | "fellowship"
  | "evangelism"
  | "growth";

export type ChurchValue = {
  name: string;
  description: string;
  icon: ValueIconName;
  accent: "green" | "turquoise" | "blue" | "orange" | "purple" | "yellow";
};

export const churchValues: ChurchValue[] = [
  {
    name: "Faith",
    description:
      "Trusting God completely and walking confidently in His promises, day by day.",
    icon: "faith",
    accent: "green",
  },
  {
    name: "Love",
    description:
      "Welcoming every person with the compassion of Christ and caring for one another.",
    icon: "love",
    accent: "orange",
  },
  {
    name: "Holiness",
    description:
      "Pursuing a life that honours God in our words, our choices and our conduct.",
    icon: "holiness",
    accent: "blue",
  },
  {
    name: "Service",
    description:
      "Using our gifts and time to serve God and build up His people faithfully.",
    icon: "service",
    accent: "turquoise",
  },
  {
    name: "Fellowship",
    description:
      "Building genuine relationships where every person is known, valued and supported.",
    icon: "fellowship",
    accent: "yellow",
  },
  {
    name: "Evangelism",
    description:
      "Sharing the hope of Jesus Christ with our neighbours, our city and the world.",
    icon: "evangelism",
    accent: "purple",
  },
  {
    name: "Spiritual Growth",
    description:
      "Growing deeper in the Word, in prayer and in daily discipleship together.",
    icon: "growth",
    accent: "green",
  },
];

/**
 * General introduction only. Replace with the church's approved statement of
 * faith once it has been supplied and confirmed by leadership.
 */
export const beliefsIntroduction = [
  "We are a Christian community rooted in the Bible. We believe that God's Word is our guide for faith and daily living, and we are committed to knowing Christ, pursuing holiness and loving our neighbours.",
  "We believe in the transforming power of the gospel, the importance of prayer and the calling of every believer to grow and serve.",
];

export const beliefsNotice =
  "A fuller statement of faith will be published here once the church's approved doctrinal statement is supplied.";

export const historyPlaceholder = {
  title: "Our history is being compiled",
  body: "This space is reserved for the story of how God planted and has sustained RCCG Living Seed Church, Ota. Confirmed dates, milestones and achievements will be published here once they are provided by the church.",
};
