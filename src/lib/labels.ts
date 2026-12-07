import type { CheckKey, CheckLabel } from './types';

const UNKNOWN: CheckLabel = { label: 'Unknown', tone: 'unknown', meaning: 'Not enough public information to say yet.' };

/** Allowed labels for each check, in the same words as the tracker's Criteria Key. */
export const CHECK_LABELS: Record<CheckKey, CheckLabel[]> = {
  relationships: [
    { label: 'Connector', tone: 'good', meaning: 'Helps a child stay in touch with people they know or meet, near or far: chat, calls, following, sharing.' },
    { label: 'Encourages Collaboration', tone: 'good', meaning: 'Built around making or playing something together with other people.' },
    { label: 'Content for Common Ground', tone: 'info', meaning: 'No contact with others, or little, but shared shows, games or videos give families and friends something to talk about.' },
    { label: 'Disconnector', tone: 'bad', meaning: 'Built around one person and the product, and can stand in for time with people (for example, an AI chatbot).' },
    UNKNOWN,
  ],
  guidelines: [
    { label: 'Clear Guidelines for Youth', tone: 'good', meaning: 'Written rules for minors that are on by default: age limits, teen or child accounts, and parent tools.' },
    { label: 'Some Guidelines for Youth', tone: 'mid', meaning: "Some youth rules exist, but they are partial, opt-in, or don't cover this version." },
    { label: 'No Guidelines for Youth', tone: 'bad', meaning: 'No youth-specific rules, usually because the product is meant for adults only.' },
    UNKNOWN,
  ],
  biases: [
    { label: 'Heavy Algorithm Focus', tone: 'bad', meaning: "What a child sees is mostly chosen by a recommendation feed based on their behavior." },
    { label: 'Algorithm and Natural Content Discovery', tone: 'mid', meaning: 'Some recommendations, but kids also find content by choosing it themselves: searching, browsing, or joining friends.' },
    { label: 'No Algorithm', tone: 'good', meaning: 'No recommendation feed: the child or a parent chooses everything.' },
    UNKNOWN,
  ],
  location: [
    { label: 'Shares Where You Are by Default', tone: 'bad', meaning: 'Other people can see where the child is unless someone turns it off.' },
    { label: 'Not Shared by Default', tone: 'good', meaning: "No one else sees the child's location unless the child chooses to share it (or there's no location feature)." },
    { label: 'Location Sharing In Parent Settings', tone: 'mid', meaning: 'Location sharing exists, and parents can see or switch it off in parent supervision.' },
    UNKNOWN,
  ],
  access: [
    { label: 'Anyone Can Find You', tone: 'bad', meaning: "Strangers can find a minor's profile or content under default settings, or regulators found they can." },
    { label: 'Can Make Account Without Parent', tone: 'warn', meaning: 'A minor can sign up alone, usually by typing a birth date.' },
    { label: 'Can Change Settings Without Parent', tone: 'mid', meaning: 'A parent sets the account up, but the child can change settings or get around them (for example, switching profiles).' },
    { label: 'All Settings Go Through Parent', tone: 'good', meaning: 'A child account must be created or linked by a parent, and only that parent can loosen settings.' },
    { label: 'Adult Controlled', tone: 'good', meaning: 'Accounts and settings are run by another adult, such as a school, not the parent.' },
    { label: 'No Account Needed', tone: 'info', meaning: 'There are no accounts or profiles at all.' },
    UNKNOWN,
  ],
  messaging: [
    { label: 'Anyone Can Message You By Default', tone: 'bad', meaning: "People the child doesn't know can send messages or message requests under default settings." },
    { label: 'You Decide Who Messages You', tone: 'mid', meaning: 'By default only people the child accepts (friends, followers, invited people) can message them.' },
    { label: 'Parents Review For Messaging Available', tone: 'good', meaning: 'Parents approve contacts or control who can message the child.' },
    { label: 'No Private Messaging', tone: 'info', meaning: 'Public or filtered chat only: no one can send the child a private message.' },
    { label: 'No Messaging', tone: 'info', meaning: 'There is no way for people to message each other.' },
    UNKNOWN,
  ],
  parentalControls: [
    { label: 'Parents Control All LAM Settings', tone: 'good', meaning: 'Parents can manage Location, Access and Messaging settings for this version.' },
    { label: 'Parents Control Some LAM Settings', tone: 'mid', meaning: "Parent tools exist but miss some of Location, Access or Messaging, are opt-in for the teen, or don't reach this version." },
    { label: 'No Parent Controls', tone: 'bad', meaning: 'No parent tools for this version, even though there are settings that matter.' },
    { label: 'Adult Controlled', tone: 'good', meaning: 'Settings are controlled by another adult, such as a school, not the parent.' },
    { label: 'Not Applicable', tone: 'info', meaning: 'Nothing needs controlling: no accounts, chat, location or purchases.' },
    UNKNOWN,
  ],
};

export function labelFor(check: CheckKey, value: string): CheckLabel | undefined {
  return CHECK_LABELS[check].find((l) => l.label === value);
}
